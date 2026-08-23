let listeners = [];
let count = 0;

const emit = () => {
    const active = count > 0;
    listeners.forEach((fn) => fn(active));
};

export const pushLoading = () => {
    count += 1;
    emit();
};

export const popLoading = () => {
    count = Math.max(0, count - 1);
    emit();
};

export const subscribeLoading = (fn) => {
    listeners.push(fn);
    return () => {
        listeners = listeners.filter((l) => l !== fn);
    };
};
