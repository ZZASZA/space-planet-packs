import { createContext, useContext, useReducer } from 'react'

const FilterContext = createContext()

const initialState = {
  searchQuery: '',
  selectedCategories: [],
  sizeRange: null,
  minRating: 0,
  sortBy: 'newest',
}

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'TOGGLE_CATEGORY': {
      const cat = action.payload
      const selected = state.selectedCategories.includes(cat)
        ? state.selectedCategories.filter((c) => c !== cat)
        : [...state.selectedCategories, cat]
      return { ...state, selectedCategories: selected }
    }
    case 'SET_SIZE_RANGE':
      return {
        ...state,
        sizeRange: state.sizeRange?.value === action.payload?.value ? null : action.payload,
      }
    case 'SET_MIN_RATING':
      return {
        ...state,
        minRating: state.minRating === action.payload ? 0 : action.payload,
      }
    case 'SET_SORT':
      return { ...state, sortBy: action.payload }
    case 'RESET_FILTERS':
      return { ...initialState }
    default:
      return state
  }
}

export function FilterProvider({ children }) {
  const [state, dispatch] = useReducer(filterReducer, initialState)

  return (
    <FilterContext.Provider value={{ filters: state, dispatch }}>
      {children}
    </FilterContext.Provider>
  )
}

export function useFilters() {
  const context = useContext(FilterContext)
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider')
  }
  return context
}
