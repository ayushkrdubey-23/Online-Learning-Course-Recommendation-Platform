import { useState } from 'react'
import { Filter, SlidersHorizontal, X } from 'lucide-react'

export const CourseFilters = ({
  categories,
  levels,
  skills,
  activeFilters,
  onChange,
  onClear,
}) => {
  const [open, setOpen] = useState(false)
  const activeCount =
    (activeFilters.search ? 1 : 0) +
    (activeFilters.category ? 1 : 0) +
    (activeFilters.level ? 1 : 0) +
    (activeFilters.skill ? 1 : 0)

  return (
    <div className="flex flex-col lg:flex-row gap-4 items-end">
      <div className="relative w-full lg:w-auto">
        <input
          type="text"
          placeholder="Search courses..."
          value={activeFilters.search || ''}
          onChange={(e) => onChange({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onChange({ category: activeFilters.category ? '' : 'Web Development' })}
          className={`px-3 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
            activeFilters.category ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          Category
        </button>
        <button
          onClick={() => onChange({ level: activeFilters.level ? '' : 'beginner' })}
          className={`px-3 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
            activeFilters.level ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          Level
        </button>
        <button
          onClick={setOpen.bind(null, true)}
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>
      {activeCount > 0 && (
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm font-medium hover:bg-red-100"
        >
          <X className="w-3 h-3" /> Clear filters
        </button>
      )}
      {open && (
        <div className="mt-3 p-4 rounded-xl border border-gray-200 bg-white shadow-lg w-full lg:w-80">
          <h4 className="text-xs font-semibold uppercase text-gray-400 mb-3">Categories</h4>
          <div className="space-y-1 mb-4">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => onChange({ category: c })}
                className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                  activeFilters.category === c
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <h4 className="text-xs font-semibold uppercase text-gray-400 mb-3">Level</h4>
          <div className="space-y-1">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => onChange({ level: l })}
                className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                  activeFilters.level === l
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

const SearchIcon = ({ className = '' }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
)
