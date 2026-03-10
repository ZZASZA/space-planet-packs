import { getCategoryLabel } from '../../utils/helpers'

export default function PackDetail({ pack }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="tag-pill">{getCategoryLabel(pack.category)}</span>
        {pack.featured && (
          <span className="inline-block bg-star-400/20 text-star-400 text-xs px-2.5 py-1 rounded-full border border-star-400/30">
            精选
          </span>
        )}
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{pack.name}</h1>

      <p className="text-sm text-gray-400 mb-6">
        by <span className="text-nebula-400">{pack.author}</span> &middot; 版本 {pack.version}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {pack.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-space-700/60 text-gray-400 px-2.5 py-1 rounded-full border border-white/5"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="prose prose-invert max-w-none">
        <h3 className="text-base font-semibold text-gray-200 mb-3">详细介绍</h3>
        <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-line">
          {pack.longDescription}
        </p>
      </div>
    </div>
  )
}
