import { Star } from 'lucide-react'

export default function CommentItem({ comment }) {
  return (
    <div className="py-4 border-b border-white/5 last:border-0">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-nebula-500/20 flex items-center justify-center text-xs text-nebula-400 font-medium">
            {comment.author.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-gray-300">{comment.author}</span>
        </div>
        <div className="flex items-center gap-2">
          {comment.rating > 0 && (
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-3 h-3 ${
                    s <= comment.rating ? 'text-star-400 fill-star-400' : 'text-gray-700'
                  }`}
                />
              ))}
            </div>
          )}
          <span className="text-xs text-gray-600">
            {new Date(comment.createdAt).toLocaleDateString('zh-CN')}
          </span>
        </div>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed">{comment.content}</p>
    </div>
  )
}
