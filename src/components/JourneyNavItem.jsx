import React from 'react'
import { FiNavigation } from 'react-icons/fi'

const baseClasses =
  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[0.7rem] tracking-[0.18em] uppercase transition-colors'

function JourneyNavItem({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${
        active ? 'text-sky-300' : 'text-white hover:text-sky-300'
      }`}
    >
      <FiNavigation className="text-sm" />
      <span>Journey</span>
    </button>
  )
}

export default JourneyNavItem
