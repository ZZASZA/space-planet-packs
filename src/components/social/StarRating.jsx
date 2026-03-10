import { useState } from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ rating, ratingCount, userRating, onRate }) {
  const [hovered, setHovered] = useState(0)

  const displayRating = hovered || userRating || 0
  const effectiveAvg = rating

  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-gray-300 mb-3">用户评分</h3>

      {/* Average rating display */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl font-bold text-star-400">{effectiveAvg}</span>
        <div>
          <div className="flex gap-0.5 mb-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(effectiveAvg)
                    ? 'text-star-400 fill-star-400'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">{ratingCount} 人评分</span>
        </div>
      </div>

      {/* Interactive rating */}
      <div className="border-t border-white/5 pt-4">
        <p className="text-xs text-gray-500 mb-2">
          {userRating ? '你的评分（点击修改）' : '点击星星评分'}
        </p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => onRate(star)}
              className="p-0.5 transition-transform hover:scale-110"
            >
              <Star
                className={`w-7 h-7 transition-colors ${
                  star <= displayRating
                    ? 'text-star-400 fill-star-400'
                    : 'text-gray-600 hover:text-gray-400'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
