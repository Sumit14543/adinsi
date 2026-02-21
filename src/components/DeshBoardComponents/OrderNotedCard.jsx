import React, { useState } from 'react'
import { NotesIcon } from '../../assets/SvgIcons/SvgIcons'

const OrderNotedCard = ({title,placeholder,}) => {
  const [note, setNote] = useState('')
  const [savedNote, setSavedNote] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (note.trim()) {
      setIsSubmitting(true)
      // Simulate API call or save note
      setTimeout(() => {
        setSavedNote(note)
        setIsSubmitting(false)
        // Optional: Clear input after save
        // setNote('')
      }, 500)
    }
  }

  const handleClear = () => {
    setNote('')
    setSavedNote('')
  }

  return (
    <div className='flex px-8 py-6 flex-col bg-light border border-bordrColor rounded-2xl w-full h-auto justify-start items-start text-sm font-medium text-green-500'>
      {/* Header */}
      <div className='flex flex-row items-center gap-3 mb-4'>
        <NotesIcon />
        <p className='font-inter font-medium text-[16px] text-dark leading-4'>{title ||`Order Notes`}</p>
      </div>

      {/* Note Input Form */}
      <form onSubmit={handleSubmit} className='w-full'>
        <div className='flex flex-col items-start gap-3 w-full'>
          {/* Text Input */}
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={placeholder ? placeholder :'Add notes about this order...'}
            className='w-full min-h-20 p-3 border border-bordrColor rounded-lg font-inter text-sm text-dark placeholder:text-gray-400 focus:outline-none focus:border-blue-500 resize-vertical'
            disabled={isSubmitting}
          />

          {/* Display saved note if exists */}
          {savedNote && !note && (
            <div className='w-full p-3 bg-blue-50 border border-blue-200 rounded-lg'>
              <p className='font-inter text-sm text-blue-800'>{savedNote}</p>
            </div>
          )}

          {/* Buttons */}
          <div className='flex flex-row items-center gap-3'>
            <button
              type='submit'
              disabled={isSubmitting || !note.trim()}
              className={`
                px-4 py-2 rounded-lg font-inter text-sm font-medium
                ${isSubmitting || !note.trim()
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-[#167DB5] text-white hover:bg-[#0f618e]'
                } transition-colors
              `}
            >
              {isSubmitting ? 'Saving...' : 'Save Note'}
            </button>

            {(note || savedNote) && (
              <button
                type='button'
                onClick={handleClear}
                className='px-4 py-2 rounded-lg font-inter text-sm font-medium border border-red-200 text-red-600 hover:bg-red-50 transition-colors'
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Character count (optional) */}
      {note && (
        <p className='text-xs text-gray-400 mt-2'>
          {note.length} characters
        </p>
      )}
    </div>
  )
}

export default OrderNotedCard