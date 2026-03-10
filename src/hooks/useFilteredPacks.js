import { useMemo } from 'react'

export function useFilteredPacks(packs, filters) {
  return useMemo(() => {
    let result = [...packs]

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      result = result.filter(
        (pack) =>
          pack.name.toLowerCase().includes(query) ||
          pack.description.toLowerCase().includes(query) ||
          pack.author.toLowerCase().includes(query) ||
          pack.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    // Category filter
    if (filters.selectedCategories.length > 0) {
      result = result.filter((pack) =>
        filters.selectedCategories.includes(pack.category)
      )
    }

    // Size range filter
    if (filters.sizeRange) {
      const { min, max } = filters.sizeRange
      result = result.filter(
        (pack) => pack.fileSize >= min && pack.fileSize < max
      )
    }

    // Min rating filter
    if (filters.minRating > 0) {
      result = result.filter((pack) => pack.rating >= filters.minRating)
    }

    // Sort
    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
      case 'downloads':
        result.sort((a, b) => b.downloadCount - a.downloadCount)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
        break
      default:
        break
    }

    return result
  }, [packs, filters])
}
