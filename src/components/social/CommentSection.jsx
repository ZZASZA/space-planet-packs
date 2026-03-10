import { MessageSquare } from 'lucide-react'
import CommentForm from './CommentForm'
import CommentItem from './CommentItem'

export default function CommentSection({ comments, onAddComment }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-4 h-4 text-gray-400" />
        <h3 className="text-sm font-semibold text-gray-300">
          评论 ({comments.length})
        </h3>
      </div>

      <CommentForm onSubmit={onAddComment} />

      {comments.length > 0 && (
        <div className="mt-4 border-t border-white/5 pt-2">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      )}

      {comments.length === 0 && (
        <p className="text-center text-sm text-gray-600 py-6">
          暂无评论，来发表第一条评论吧
        </p>
      )}
    </div>
  )
}
