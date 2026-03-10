import { useState } from 'react'
import { Send, Star } from 'lucide-react'
import { generateId } from '../../utils/helpers'

export default function CommentForm({ onSubmit }) {
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!author.trim() || !content.trim()) return

    onSubmit({
      id: generateId(),
      author: author.trim(),
      content: content.trim(),
      rating,
      createdAt: new Date().toISOString(),
    })

    setAuthor('')
    setContent('')
    setRating(0)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-3">
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="你的昵称"
          maxLength={20}
          className="flex-1 bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-sm
                     text-white placeholder-gray-500 focus:outline-none focus:border-nebula-500/50"
        />
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onMouseEnter={() => setHovered(s)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(s)}
              className="p-0.5"
            >
              <Star
                className={`w-4 h-4 transition-colors ${
                  s <= (hovered || rating)
                    ? 'text-star-400 fill-star-400'
                    : 'text-gray-600'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="写下你的评论..."
          rows={3}
          maxLength={500}
          className="flex-1 bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-sm
                     text-white placeholder-gray-500 focus:outline-none focus:border-nebula-500/50
                     resize-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!author.trim() || !content.trim()}
          className="glow-button-sm inline-flex items-center gap-1.5 disabled:opacity-40
                     disabled:cursor-not-allowed disabled:shadow-none"
        >
          <Send className="w-3.5 h-3.5" />
          发表评论
        </button>
      </div>
    </form>
  )
}
