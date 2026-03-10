import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useFilters } from '../../contexts/FilterContext'

export default function SearchBar() {
  const { filters, dispatch } = useFilters()
  const [inputValue, setInputValue] = useState(filters.searchQuery)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH', payload: inputValue })
    }, 300)
    return () => clearTimeout(timerRef.current)
  }, [inputValue, dispatch])

  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="搜索扩展包名称、作者、标签..."
        className="w-full pl-12 pr-10 py-3 bg-space-800/80 border border-white/10 rounded-xl
                   text-white placeholder-gray-500 focus:outline-none focus:border-nebula-500/50
                   focus:ring-1 focus:ring-nebula-500/30 transition-all"
      />
      {inputValue && (
        <button
          onClick={() => setInputValue('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
