import { ChevronDown } from 'lucide-react'
import { useFilters } from '../../contexts/FilterContext'
import { SORT_OPTIONS } from '../../utils/constants'

export default function SortDropdown() {
  const { filters, dispatch } = useFilters()

  return (
    <div className="relative inline-block">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">排序:</span>
        <div className="relative">
          <select
            value={filters.sortBy}
            onChange={(e) => dispatch({ type: 'SET_SORT', payload: e.target.value })}
            className="appearance-none bg-space-800/80 border border-white/10 rounded-lg
                       text-sm text-gray-300 pl-3 pr-8 py-1.5 focus:outline-none
                       focus:border-nebula-500/50 cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
