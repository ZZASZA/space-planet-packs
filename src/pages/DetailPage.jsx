import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useUserData } from '../contexts/UserDataContext'
import planetPacks from '../data/planetPacks.json'
import PackGallery from '../components/pack/PackGallery'
import PackDetail from '../components/pack/PackDetail'
import PackMeta from '../components/pack/PackMeta'
import DownloadButton from '../components/pack/DownloadButton'
import StarRating from '../components/social/StarRating'
import CommentSection from '../components/social/CommentSection'

export default function DetailPage() {
  const { id } = useParams()
  const { userData, dispatch } = useUserData()

  const pack = planetPacks.find((p) => p.id === id)

  if (!pack) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">扩展包未找到</h1>
        <p className="text-gray-400 mb-6">该扩展包不存在或已被移除</p>
        <Link to="/browse" className="glow-button-sm inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          返回浏览
        </Link>
      </div>
    )
  }

  const userRating = userData.ratings[pack.id] || 0
  const comments = userData.comments[pack.id] || []

  const handleRate = (rating) => {
    dispatch({ type: 'SET_RATING', payload: { packId: pack.id, rating } })
  }

  const handleAddComment = (comment) => {
    dispatch({ type: 'ADD_COMMENT', payload: { packId: pack.id, comment } })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link
        to="/browse"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        返回浏览
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - Gallery + Detail */}
          <div className="lg:col-span-2 space-y-8">
            <PackGallery pack={pack} />
            <PackDetail pack={pack} />
          </div>

          {/* Right column - Meta + Download + Rating + Comments */}
          <div className="space-y-6">
            <DownloadButton pack={pack} />
            <PackMeta pack={pack} />
            <StarRating
              rating={pack.rating}
              ratingCount={pack.ratingCount}
              userRating={userRating}
              onRate={handleRate}
            />
            <CommentSection
              comments={comments}
              onAddComment={handleAddComment}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
