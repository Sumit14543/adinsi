const test = require('node:test');
const assert = require('node:assert/strict');
const { harness } = require('./helpers/frontendHarness.cjs');

test('nested dialogs retain the scroll lock until the final dialog closes', () => {
  const h = harness();
  const { lockBodyScroll } = h.load('src/lib/bodyScrollLock.js');
  for (const reverse of [false, true]) {
    const body = { style: { overflow: 'auto' } };
    const releases = [lockBodyScroll(body), lockBodyScroll(body)];
    if (reverse) releases.reverse();
    releases[0]();
    assert.equal(body.style.overflow, 'hidden');
    releases[0]();
    assert.equal(body.style.overflow, 'hidden');
    releases[1]();
    assert.equal(body.style.overflow, 'auto');
  }
});

test('a closed dialog cannot release an open dialog scroll lock', () => {
  const h = harness();
  const Dialog = h.load('src/components/DeshBoardComponents/common/Dialog.jsx').default;
  h.render(Dialog, { isOpen: true, onClose() {} }, 'open');
  const cleanup = h.effects.pop()();
  assert.equal(h.document.body.style.overflow, 'hidden');
  assert.equal(h.render(Dialog, { isOpen: false }, 'closed'), null);
  assert.equal(h.effects.pop()(), undefined);
  assert.equal(h.document.body.style.overflow, 'hidden');
  cleanup();
  assert.equal(h.document.body.style.overflow, 'auto');
});

test('Escape remains opt-in and dialog markup/classes retain their existing defaults', () => {
  const h = harness();
  let keydown, closed = 0;
  h.document.addEventListener = (name, fn) => { if (name === 'keydown') keydown = fn; };
  const Dialog = h.load('src/components/DeshBoardComponents/common/Dialog.jsx').default;
  for (const closeOnEsc of [false, true]) {
    const tree = h.render(Dialog, { isOpen: true, title: 'Existing title', onClose: () => closed++, closeOnEsc });
    assert.ok(h.find(tree, node => node.props?.role === 'dialog'));
    assert.ok(h.find(tree, node => node.props?.className?.includes('max-w-md')));
    const cleanup = h.effects.pop()();
    keydown({ key: 'Escape' });
    assert.equal(closed, closeOnEsc ? 1 : 0);
    cleanup();
  }
});

const confirmationFiles = [
  'src/WindowPages/StoreAdmin/BatchExiry/components/ConfirmBatchDetailsModal.jsx',
  'src/WindowPages/SuperAdmin/BatchExpiry/components/ConfirmBatchDetailsModal.jsx',
];
function confirmation(file, onConfirm) {
  const h = harness();
  const component = h.load(file).default;
  let closed = 0;
  const batchData = { product: 'Synthetic Product', batchNumber: 'SYN-1', quantity: 12, expiryDate: '2027-01-01' };
  const props = { isOpen: true, batchData, onConfirm, onClose: () => closed++ };
  const render = () => h.render(component, props);
  const confirmButton = () => h.find(render(), node => node.type === 'button' && node.props.children === 'Confirm & Add');
  return { h, batchData, render, confirmButton, get closed() { return closed; } };
}
for (const file of confirmationFiles) {
  test(`${file}: pending confirmation stays open and duplicate clicks run once`, async () => {
    let finish, calls = 0, payload;
    const pending = new Promise(resolve => { finish = resolve; });
    const f = confirmation(file, value => { calls++; payload = value; return pending; });
    const button = f.confirmButton();
    assert.ok(button);
    const first = button.props.onClick();
    await button.props.onClick();
    assert.equal(f.h.timers.length, 1);
    assert.equal(f.h.timers[0].ms, 2000);
    f.h.timers.shift().fn();
    await Promise.resolve();
    assert.equal(calls, 1);
    assert.equal(payload, f.batchData);
    assert.equal(f.closed, 0);
    assert.ok(f.h.find(f.render(), node => node.type === 'button' && node.props.disabled));
    finish();
    await first;
    assert.equal(f.closed, 1);
  });

  test(`${file}: failure keeps form open and allows retry`, async () => {
    let fail = true;
    const f = confirmation(file, () => { if (fail) throw new Error('Synthetic save failed'); });
    let run = f.confirmButton().props.onClick();
    f.h.timers.shift().fn();
    await run;
    assert.equal(f.closed, 0);
    assert.equal(f.h.toasts[0].method, 'error');
    assert.ok(f.confirmButton());
    fail = false;
    run = f.confirmButton().props.onClick();
    f.h.timers.shift().fn();
    await run;
    assert.equal(f.closed, 1);
  });

  test(`${file}: demo success text, delay and destination stay the same`, async () => {
    const f = confirmation(file);
    const run = f.confirmButton().props.onClick();
    f.h.timers.shift().fn();
    await run;
    assert.equal(f.closed, 1);
    assert.equal(f.h.toasts[0].message, 'Batch added successfully');
    const navigation = f.h.timers.shift();
    assert.equal(navigation.ms, 1500);
    navigation.fn();
    assert.equal(f.h.navigations[0][0], '/dashboard/batch-expiry');
  });
}

for (const file of [
  'src/WindowPages/StoreAdmin/StockAlerts/StockAlerts.jsx',
  'src/WindowPages/SuperAdmin/StockAlerts/StockAlerts.jsx',
  'src/WindowPages/SuperAdmin/UsersRoles/UsersRoles.jsx',
]) test(`${file}: role changes preserve a stable wrapper hook order`, () => {
  const user = { user_type: 'SUPER_ADMIN' };
  const h = harness({ user });
  const component = h.load(file).default;
  for (const role of ['SUPER_ADMIN', 'STORE_ADMIN', 'SIM', 'OPERATIONS_MANAGER', 'HUB_INVENTORY_MANAGER', 'SA']) {
    user.user_type = role;
    assert.doesNotThrow(() => h.render(component));
  }
});

test('GRN can transition between no selection and a selection without changing wrapper hooks', () => {
  const h = harness();
  const GRN = h.load('src/WindowPages/SuperAdmin/GRN/components/UpdateGRNModal.jsx').default;
  assert.equal(h.render(GRN, { grnData: null }), null);
  assert.ok(h.render(GRN, { grnData: { grnNumber: 'SYN-GRN', itemsList: [] }, isOpen: true }));
  assert.equal(h.render(GRN, { grnData: null }), null);
});

test('shipping label treats customer/product values as text and preserves safe labels', () => {
  const h = harness();
  let printed;
  h.window.open = () => ({ document: { write: html => printed = html, close() {} }, focus() {}, print() {}, close() {} });
  const { printCustomerShippingLabel } = h.load('src/WindowPages/StoreAdmin/Picklist/components.jsx/printShippingLabel.js');
  printCustomerShippingLabel({ customerName: '<img src=x onerror=alert(1)>', customerAddress: 'A & B <Street>', items: [{ name: '</td><script>bad()</script>', sku: '<SKU>', qty: '1 Pcs' }] });
  assert.ok(!printed.includes('<img src=x'));
  assert.ok(!printed.includes('<script>bad()'));
  assert.ok(printed.includes('&lt;img'));
  assert.ok(printed.includes('A &amp; B &lt;Street&gt;'));
  printCustomerShippingLabel();
  assert.ok(printed.includes('Rahul Sharma'));
  assert.ok(printed.includes('ORD-2024-1241'));
});

for (const role of ['STORE_ADMIN', 'SUPER_ADMIN']) test(`${role}: shared picklist print escapes text in the existing delivery mode`, () => {
  const marker = '<img src=x onerror=alert(1)>';
  const h = harness({ user: { user_type: role }, location: { state: {
    from: '/dashboard/picklist',
    picklist: { order: 'SYN-ORDER', store: marker, customer: { name: marker, address: marker }, products: [{ name: marker, sku: 'SYN', qty: '1 Pcs', status: 'Picked' }] },
  } } });
  let printed;
  h.window.open = () => ({ document: { write: html => printed = html, close() {} }, focus() {}, print() {}, close() {} });
  const component = h.load('src/WindowPages/SuperAdmin/PicklistPacking/PicklistDetails.jsx').default;
  const tree = h.render(component);
  const printButton = h.find(tree, node => node.props?.onClick?.name === 'handlePrintPackingLabel');
  assert.ok(printButton);
  printButton.props.onClick();
  assert.ok(!printed.includes(marker));
  assert.ok(printed.includes('&lt;img'));
  assert.ok(printed.includes('SYN-ORDER'));
});
