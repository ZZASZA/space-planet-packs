import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
import { useGameData } from '../../contexts/GameDataContext'
import { Star, Send, User, ThumbsUp, MessageCircle } from 'lucide-react'

export default function ReviewsSection() {
  const { t, language } = useLanguage()
  const { pack, ratings, comments, dispatch, getAverageRating, getRatingCount } = useGameData()
  const [userRating, setUserRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [userName, setUserName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitReview = (e) => {
    e.preventDefault()
    if (userRating === 0 || !reviewText.trim()) return

    setIsSubmitting(true)

    const newComment = {
      id: Date.now().toString(),
      userName: userName.trim() || (language === 'zh' ? '匿名用户' : 'Anonymous'),
      rating: userRating,
      text: reviewText.trim(),
      date: new Date().toISOString(),
      likes: 0,
    }

    dispatch({ type: 'ADD_COMMENT', payload: { comment: newComment } })
    dispatch({ type: 'SET_RATING', payload: { rating: userRating } })

    setTimeout(() => {
      setIsSubmitting(false)
      setUserRating(0)
      setReviewText('')
      setUserName('')
    }, 500)
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US')
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/30 to-transparent">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">{t.reviews.title}</h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
              <span className="text-4xl font-bold text-slate-800">{getAverageRating()}</span>
            </div>
            <div className="text-left">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(getAverageRating())
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-slate-500">{getRatingCount()} {language === 'zh' ? '条评价' : 'reviews'}</p>
            </div>
          </div>
        </motion.div>

        {/* Write Review Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-slate-800 mb-4">{t.reviews.writeReview}</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                {t.reviews.yourRating}
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        star <= (hoverRating || userRating)
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={language === 'zh' ? '你的名字（可选）' : 'Your name (optional)'}
                className="glass-input w-full"
              />
            </div>

            <div>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder={t.reviews.yourReview}
                rows={4}
                className="glass-input w-full resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={userRating === 0 || !reviewText.trim() || isSubmitting}
              className="glass-button-primary flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {t.reviews.submit}
            </button>
          </form>
        </motion.div>

        {/* Reviews List */}
        <div className="space-y-4">
          <AnimatePresence>
            {comments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card p-12 text-center"
              >
                <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">{t.reviews.noReviews}</p>
                <p className="text-sm text-slate-400 mt-1">{t.reviews.beFirst}</p>
              </motion.div>
            ) : (
              comments.map((comment, index) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-medium text-slate-800">{comment.userName}</span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3 h-3 ${
                                star <= comment.rating
                                  ? 'text-amber-500 fill-amber-500'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">{formatDate(comment.date)}</span>
                      </div>
                      <p className="text-slate-700 text-sm leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
