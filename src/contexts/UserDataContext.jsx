import { createContext, useContext, useReducer, useEffect } from 'react'

const UserDataContext = createContext()

function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch {
    return fallback
  }
}

const initialState = {
  ratings: loadFromStorage('sfs_ratings', {}),
  comments: loadFromStorage('sfs_comments', {}),
}

function userDataReducer(state, action) {
  switch (action.type) {
    case 'SET_RATING': {
      const newRatings = { ...state.ratings, [action.payload.packId]: action.payload.rating }
      return { ...state, ratings: newRatings }
    }
    case 'ADD_COMMENT': {
      const { packId, comment } = action.payload
      const packComments = state.comments[packId] || []
      const newComments = {
        ...state.comments,
        [packId]: [comment, ...packComments],
      }
      return { ...state, comments: newComments }
    }
    case 'DELETE_COMMENT': {
      const { packId: pid, commentId } = action.payload
      const filtered = (state.comments[pid] || []).filter((c) => c.id !== commentId)
      return {
        ...state,
        comments: { ...state.comments, [pid]: filtered },
      }
    }
    default:
      return state
  }
}

export function UserDataProvider({ children }) {
  const [state, dispatch] = useReducer(userDataReducer, initialState)

  useEffect(() => {
    localStorage.setItem('sfs_ratings', JSON.stringify(state.ratings))
  }, [state.ratings])

  useEffect(() => {
    localStorage.setItem('sfs_comments', JSON.stringify(state.comments))
  }, [state.comments])

  return (
    <UserDataContext.Provider value={{ userData: state, dispatch }}>
      {children}
    </UserDataContext.Provider>
  )
}

export function useUserData() {
  const context = useContext(UserDataContext)
  if (!context) {
    throw new Error('useUserData must be used within a UserDataProvider')
  }
  return context
}
