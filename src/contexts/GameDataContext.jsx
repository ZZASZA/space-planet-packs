import { createContext, useContext, useReducer, useEffect } from 'react'
import gamePack from '../data/gamePack.json'

const GameDataContext = createContext()

function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch {
    return fallback
  }
}

const initialState = {
  pack: loadFromStorage('ge_pack', gamePack),
  ratings: loadFromStorage('ge_ratings', {}),
  comments: loadFromStorage('ge_comments', []),
  downloadStats: loadFromStorage('ge_downloads', {
    totalDownloads: gamePack.versions.reduce((sum, v) => sum + v.downloadCount, 0),
    versionDownloads: {},
  }),
}

function gameDataReducer(state, action) {
  switch (action.type) {
    case 'SET_RATING': {
      const { rating } = action.payload
      const newRatings = { ...state.ratings, [state.pack.id]: rating }
      return { ...state, ratings: newRatings }
    }
    case 'ADD_COMMENT': {
      const { comment } = action.payload
      const newComments = [comment, ...state.comments]
      return { ...state, comments: newComments }
    }
    case 'DELETE_COMMENT': {
      const { commentId } = action.payload
      const filtered = state.comments.filter((c) => c.id !== commentId)
      return { ...state, comments: filtered }
    }
    case 'INCREMENT_DOWNLOAD': {
      const { versionId } = action.payload
      const newVersionDownloads = {
        ...state.downloadStats.versionDownloads,
        [versionId]: (state.downloadStats.versionDownloads[versionId] || 0) + 1,
      }
      const newDownloadStats = {
        totalDownloads: state.downloadStats.totalDownloads + 1,
        versionDownloads: newVersionDownloads,
      }
      return { ...state, downloadStats: newDownloadStats }
    }
    case 'UPDATE_PACK': {
      const { pack } = action.payload
      return { ...state, pack: { ...state.pack, ...pack } }
    }
    case 'ADD_VERSION': {
      const { version } = action.payload
      const newVersions = [...state.pack.versions, version]
      return { ...state, pack: { ...state.pack, versions: newVersions } }
    }
    default:
      return state
  }
}

export function GameDataProvider({ children }) {
  const [state, dispatch] = useReducer(gameDataReducer, initialState)

  useEffect(() => {
    localStorage.setItem('ge_ratings', JSON.stringify(state.ratings))
  }, [state.ratings])

  useEffect(() => {
    localStorage.setItem('ge_comments', JSON.stringify(state.comments))
  }, [state.comments])

  useEffect(() => {
    localStorage.setItem('ge_downloads', JSON.stringify(state.downloadStats))
  }, [state.downloadStats])

  useEffect(() => {
    // 保存完整的包数据到 localStorage，包括版本更新
    localStorage.setItem('ge_pack', JSON.stringify(state.pack))
  }, [state.pack])

  const getAverageRating = () => {
    const packRatings = Object.values(state.ratings)
    if (packRatings.length === 0) return state.pack.rating
    const sum = packRatings.reduce((a, b) => a + b, 0)
    return (sum / packRatings.length).toFixed(1)
  }

  const getRatingCount = () => {
    return Object.keys(state.ratings).length + state.pack.ratingCount
  }

  const getTotalDownloads = () => {
    return state.downloadStats.totalDownloads
  }

  const getVersionDownloadCount = (versionId) => {
    const baseCount = state.pack.versions.find(v => v.version === versionId)?.downloadCount || 0
    const additionalCount = state.downloadStats.versionDownloads[versionId] || 0
    return baseCount + additionalCount
  }

  return (
    <GameDataContext.Provider
      value={{
        pack: state.pack,
        ratings: state.ratings,
        comments: state.comments,
        downloadStats: state.downloadStats,
        dispatch,
        getAverageRating,
        getRatingCount,
        getTotalDownloads,
        getVersionDownloadCount,
      }}
    >
      {children}
    </GameDataContext.Provider>
  )
}

export function useGameData() {
  const context = useContext(GameDataContext)
  if (!context) {
    throw new Error('useGameData must be used within a GameDataProvider')
  }
  return context
}
