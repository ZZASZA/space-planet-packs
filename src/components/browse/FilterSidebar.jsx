import { RotateCcw, Star } from 'lucide-react'
import { useFilters } from '../../contexts/FilterContext'
import { CATEGORIES, SIZE_RANGES } from '../../utils/constants'

export default function FilterSidebar() {
  const { filters, dispatch } = useFilters()

  const hasActiveFilters =
    filters.selectedCategories.length > 0 || filters.sizeRange || filters.minRating > 0

  return (
    <div className="space-y-6">
      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={() => dispatch({ type: 'RESET_FILTERS' })}
          className="flex items-center gap-1.5 text-sm text-nebula-400 hover:text-nebula-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置筛选
        </button>
      )}

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">行星分类</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filters.selectedCategories.includes(cat.value)
            return (
              <button
                key={cat.value}
                onClick={() => dispatch({ type: 'TOGGLE_CATEGORY', payload: cat.value })}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                  border transition-all ${
                    active
                      ? 'bg-nebula-500/20 border-nebula-500/50 text-nebula-300'
                      : 'bg-space-800/60 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-300'
                  }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Size Range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">文件大小</h3>
        <div className="flex flex-wrap gap-2">
          {SIZE_RANGES.map((range) => {
            const active = filters.sizeRange?.value === range.value
            return (
              <button
                key={range.value}
                onClick={() => dispatch({ type: 'SET_SIZE_RANGE', payload: range })}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  active
                    ? 'bg-cosmic-500/20 border-cosmic-500/50 text-cosmic-400'
                    : 'bg-space-800/60 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-300'
                }`}
              >
                {range.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Min Rating */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">最低评分</h3>
        <div className="flex gap-2">
          {[3, 4, 4.5].map((rating) => {
            const active = filters.minRating === rating
            return (
              <button
                key={rating}
                onClick={() => dispatch({ type: 'SET_MIN_RATING', payload: rating })}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium
                  border transition-all ${
                    active
                      ? 'bg-star-400/20 border-star-400/50 text-star-400'
                      : 'bg-space-800/60 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-300'
                  }`}
              >
                <Star className="w-3 h-3 fill-current" />
                {rating}+
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
