import React, { useEffect, useMemo, useRef, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

const parseTime = (value) => {
    if (!value) return { hour: null, minute: null }
    const parts = value.split(':').map(Number)
    return {
        hour: Number.isNaN(parts[0]) ? null : parts[0],
        minute: Number.isNaN(parts[1]) ? null : parts[1],
    }
}

const TimePicker = ({
    value = '',
    onChange,
    placeholder = '--:--',
    disabled = false,
    className = '',
}) => {
    const [open, setOpen] = useState(false)
    const [mode, setMode] = useState('hour')
    const [pendingPeriod, setPendingPeriod] = useState('AM')
    const wrapRef = useRef(null)

    const { hour, minute } = useMemo(() => parseTime(value), [value])
    const period = hour !== null ? (hour >= 12 ? 'PM' : 'AM') : pendingPeriod

    useEffect(() => {
        if (!open) return undefined
        const handlePointer = (e) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
        }
        const handleKey = (e) => {
            if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('mousedown', handlePointer)
        document.addEventListener('keydown', handleKey)
        return () => {
            document.removeEventListener('mousedown', handlePointer)
            document.removeEventListener('keydown', handleKey)
        }
    }, [open])

    const openPicker = () => {
        if (disabled) return
        setMode(hour === null || minute === null ? 'hour' : 'minute')
        setOpen(true)
    }

    const to24 = (h12, p) => (h12 % 12) + (p === 'PM' ? 12 : 0)

    const handleHourSelect = (h12) => {
        onChange?.(`${pad(to24(h12, period))}:${pad(minute ?? 0)}`)
        setMode('minute')
    }

    const handlePeriodSelect = (p) => {
        setPendingPeriod(p)
        if (hour === null) return
        onChange?.(`${pad(to24((hour % 12) || 12, p))}:${pad(minute ?? 0)}`)
    }

    const handleMinuteSelect = (m) => {
        if (hour === null) return
        onChange?.(`${pad(hour)}:${pad(m)}`)
        setOpen(false)
    }

    const marks = useMemo(
        () =>
            Array.from({ length: 12 }, (_, p) => {
                const angle = (p * 30 - 90) * (Math.PI / 180)
                return {
                    p,
                    x: 50 + 40 * Math.cos(angle),
                    y: 50 + 40 * Math.sin(angle),
                }
            }),
        []
    )

    const activeP =
        mode === 'hour'
            ? hour !== null
                ? hour % 12
                : null
            : minute !== null
                ? Math.floor(minute / 5) % 12
                : null

    const handAngle = activeP !== null ? activeP * 30 : 0
    const handHeight = 40

    const displayValue =
        hour !== null ? `${((hour % 12) || 12)}:${pad(minute ?? 0)} ${period}` : ''

    const renderClockNumbers = () =>
        marks.map(({ p, x, y }) => {
            if (mode === 'hour') {
                const label = p === 0 ? '12' : String(p)
                const isSelected = hour !== null && ((hour % 12) || 12) === (p === 0 ? 12 : p)
                return (
                    <button
                        key={`hour-${p}`}
                        type="button"
                        onClick={() => handleHourSelect(p === 0 ? 12 : p)}
                        className={`absolute flex items-center justify-center w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full font-inter text-sm transition-colors ${
                            isSelected
                                ? 'bg-green text-white'
                                : 'text-dark hover:bg-green-100'
                        }`}
                        style={{ left: `${x}%`, top: `${y}%` }}
                    >
                        {label}
                    </button>
                )
            }

            const minuteValue = p === 0 ? 0 : p * 5
            return (
                <button
                    key={`minute-${p}`}
                    type="button"
                    onClick={() => handleMinuteSelect(minuteValue)}
                    className={`absolute flex items-center justify-center w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full font-inter text-sm transition-colors ${
                        minute === minuteValue
                            ? 'bg-green text-white'
                            : 'text-dark hover:bg-green-100'
                    }`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                >
                    {pad(minuteValue)}
                </button>
            )
        })

    return (
        <div ref={wrapRef} className="relative">
            <input
                type="text"
                readOnly
                disabled={disabled}
                placeholder={placeholder}
                value={displayValue || value}
                onFocus={openPicker}
                onClick={() => (open ? setOpen(false) : openPicker())}
                className={`${className} cursor-pointer`}
            />

            {open && (
                <div className="absolute left-0 bottom-full mb-2 w-64 bg-white border border-bordrColor rounded-2xl shadow-lg p-4 z-50">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <button
                            type="button"
                            onClick={() => setMode('hour')}
                            className={`font-inter font-semibold text-xl leading-6 px-2 py-0.5 rounded-lg ${
                                mode === 'hour' ? 'bg-green-100 text-green' : 'text-dark'
                            }`}
                        >
                            {hour !== null ? (hour % 12) || 12 : '--'}
                        </button>
                        <span className="font-inter font-semibold text-xl text-dark">:</span>
                        <button
                            type="button"
                            onClick={() => hour !== null && setMode('minute')}
                            className={`font-inter font-semibold text-xl leading-6 px-2 py-0.5 rounded-lg ${
                                mode === 'minute' ? 'bg-green-100 text-green' : 'text-dark'
                            } ${hour === null ? 'opacity-40' : ''}`}
                        >
                            {minute !== null ? pad(minute) : '--'}
                        </button>
                        <div className="flex flex-col gap-0.5 ml-1">
                            {['AM', 'PM'].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => handlePeriodSelect(p)}
                                    className={`font-inter font-medium text-[10px] leading-3 px-1.5 py-0.5 rounded-md ${
                                        period === p
                                            ? 'bg-green text-white'
                                            : 'text-[#7E6F67] hover:bg-gray-100'
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="relative w-full aspect-square rounded-full bg-gray-50 border border-bordrColor">
                        {activeP !== null && (
                            <>
                                <div
                                    className="absolute w-0.5 bg-green"
                                    style={{
                                        left: '50%',
                                        top: '50%',
                                        height: `${handHeight}%`,
                                        transformOrigin: 'bottom center',
                                        transform: `translateX(-50%) translateY(-100%) rotate(${handAngle}deg)`,
                                    }}
                                />
                                <div className="absolute left-1/2 top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green" />
                            </>
                        )}
                        {renderClockNumbers()}
                    </div>
                </div>
            )}
        </div>
    )
}

export default TimePicker
