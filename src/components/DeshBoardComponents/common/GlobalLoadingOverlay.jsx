import React, { useEffect, useState } from 'react'
import { subscribeLoading } from '../../../lib/loadingBus'

const GlobalLoadingOverlay = () => {
    const [active, setActive] = useState(false)

    useEffect(() => subscribeLoading(setActive), [])

    if (!active) return null

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50">
            <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 border-4 border-[#12BC12] border-t-transparent rounded-full animate-spin"></div>
                <p className="font-inter font-medium text-sm text-white">Please wait...</p>
            </div>
        </div>
    )
}

export default GlobalLoadingOverlay
