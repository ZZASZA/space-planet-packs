import { useState, useEffect } from 'react'
import { Filter } from 'lucide-react'
import { useFilters } from '../contexts/FilterContext'
import { useFilteredPacks } from '../hooks/useFilteredPacks'
import SearchBar from '../components/browse/SearchBar'
import FilterSidebar from '../components/browse/FilterSidebar'
import SortDropdown from '../components/browse/SortDropdown'
import PackGrid from '../components/browse/PackGrid'
import planetPacks from '../data/planetPacks.json'

export default function BrowsePage() {
  const { filters } = useFilters()
  const [customPacks, setCustomPacks] = useState([])
  
  // Load custom packs from localStorage
  useEffect(() => {
   const stored = localStorage.getItem('sfs_custom_packs')
   if (stored) {
      setCustomPacks(JSON.parse(stored))
    }
  }, [])
  
  // Combine built-in and custom packs
  const allPacks = [...planetPacks, ...customPacks]
  const filteredPacks = useFilteredPacks(allPacks, filters)
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">浏览扩展包</h1>
        <p className="text-gray-400">
          共 {allPacks.length} 个扩展包（{customPacks.length} 个用户提交），当前显示 {filteredPacks.length} 个
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter sidebar - desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="glass-card p-5 sticky top-24">
            <FilterSidebar />
          </div>
        </aside>

        {/* Mobile filter toggle */}
        <button
          className="lg:hidden flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4" />
          {showFilters ? '收起筛选' : '展开筛选'}
        </button>

        {/* Mobile filter panel */}
        {showFilters && (
          <div className="lg:hidden glass-card p-5 mb-4">
            <FilterSidebar />
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-gray-500">
              {filteredPacks.length} 个结果
            </span>
            <SortDropdown />
          </div>
          <PackGrid packs={filteredPacks} />
        </div>
      </div>
    </div>
  )
}
