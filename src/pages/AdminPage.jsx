import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Check, X, Eye, Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import planetPacks from '../data/planetPacks.json'
import { getCategoryLabel, formatFileSize } from '../utils/helpers'

export default function AdminPage() {
  const [submissions, setSubmissions] = useState([])
  const [activeTab, setActiveTab] = useState('pending') // pending, approved, all
  const [editingPack, setEditingPack] = useState(null)
  const [editForm, setEditForm] = useState(null)

  useEffect(() => {
   const stored = localStorage.getItem('sfs_submissions')
   if (stored) {
      setSubmissions(JSON.parse(stored))
    }
  }, [])

  const handleApprove = (id) => {
   const updated = submissions.map(sub => 
      sub.id === id ? { ...sub, status: 'approved' } : sub
    )
    setSubmissions(updated)
    localStorage.setItem('sfs_submissions', JSON.stringify(updated))
    
    // Add to main planetPacks(in real app, this would update a backend)
   const approvedSubmission = updated.find(s => s.id === id)
   if (approvedSubmission) {
     const newPack = { ...approvedSubmission, status: undefined }
     const existingPacks = JSON.parse(localStorage.getItem('sfs_custom_packs') || '[]')
     existingPacks.push(newPack)
      localStorage.setItem('sfs_custom_packs', JSON.stringify(existingPacks))
    }
  }

  const handleReject = (id) => {
   const updated = submissions.map(sub =>
      sub.id === id ? { ...sub, status: 'rejected' } : sub
    )
    setSubmissions(updated)
    localStorage.setItem('sfs_submissions', JSON.stringify(updated))
  }

  const handleDelete = (id) => {
   if (!confirm('确定要删除这个扩展包吗？')) return
    
   const updated = submissions.filter(sub => sub.id !== id)
    setSubmissions(updated)
    localStorage.setItem('sfs_submissions', JSON.stringify(updated))
    
    // Also remove from custom packs
   const customPacks = JSON.parse(localStorage.getItem('sfs_custom_packs') || '[]')
   const filtered = customPacks.filter(p => p.id !== id)
    localStorage.setItem('sfs_custom_packs', JSON.stringify(filtered))
  }

  const handleEdit = (pack) => {
    setEditingPack(pack)
    setEditForm({ ...pack })
  }

  const handleSaveEdit = () => {
    // Update in submissions
   const updatedSubs = submissions.map(sub =>
      sub.id === editForm.id ? { ...editForm } : sub
    )
    setSubmissions(updatedSubs)
    localStorage.setItem('sfs_submissions', JSON.stringify(updatedSubs))
    
    // Update in custom packs
   const customPacks = JSON.parse(localStorage.getItem('sfs_custom_packs') || '[]')
   const updatedCustom = customPacks.map(p =>
      p.id === editForm.id ? { ...editForm } : p
    )
    localStorage.setItem('sfs_custom_packs', JSON.stringify(updatedCustom))
    
    setEditingPack(null)
    setEditForm(null)
  }

  const pendingCount = submissions.filter(s => s.status === 'pending').length
  const approvedCount = submissions.filter(s => s.status === 'approved').length

  const filteredSubs = submissions.filter(sub => {
   if (activeTab === 'pending') return sub.status === 'pending' || sub.status === undefined
   if (activeTab === 'approved') return sub.status === 'approved'
   return true
  })

  // Get custom packs from localStorage
  const customPacks = JSON.parse(localStorage.getItem('sfs_custom_packs') || '[]')
  const allPacks = [...planetPacks, ...customPacks]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">管理后台</h1>
            <p className="text-gray-400">审核和管理扩展包提交</p>
          </div>
          <Link to="/submit" className="glow-button-sm">
            新建扩展包
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">{pendingCount}</div>
            <div className="text-sm text-gray-500">待审核</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{approvedCount}</div>
            <div className="text-sm text-gray-500">已通过</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-white">{allPacks.length}</div>
            <div className="text-sm text-gray-500">总扩展包数</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/5">
          <button
            onClick={() => setActiveTab('pending')}
           className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'pending'
                ? 'text-nebula-400 border-b-2 border-nebula-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            待审核 ({pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
           className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'approved'
                ? 'text-green-400 border-b-2 border-green-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            已通过 ({approvedCount})
          </button>
          <button
            onClick={() => setActiveTab('all')}
           className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'all'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            全部 ({submissions.length})
          </button>
        </div>

        {/* Submissions List */}
        <div className="space-y-4">
          {filteredSubs.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Package className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">暂无提交</p>
            </div>
          ) : (
            filteredSubs.map((sub, i) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
               className="glass-card p-5"
              >
                {editingPack?.id === sub.id ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                       type="text"
                       value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                       className="bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white"
                        placeholder="名称"
                      />
                      <input
                       type="text"
                       value={editForm.author}
                        onChange={(e) => setEditForm({ ...editForm, author: e.target.value })}
                       className="bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white"
                        placeholder="作者"
                      />
                      <select
                       value={editForm.category}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                       className="bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white"
                      >
                        {CATEGORIES.map(cat => (
                          <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                      </select>
                      <input
                       type="text"
                       value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                       className="bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white"
                        placeholder="简短描述"
                      />
                    </div>
                    <textarea
                     value={editForm.longDescription}
                      onChange={(e) => setEditForm({ ...editForm, longDescription: e.target.value })}
                      rows={3}
                     className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white"
                      placeholder="详细介绍"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => { setEditingPack(null); setEditForm(null) }}
                       className="px-4 py-2 bg-space-800/60 border border-white/10 rounded-lg text-gray-300 hover:bg-space-700"
                      >
                        取消
                      </button>
                      <button
                        onClick={handleSaveEdit}
                       className="px-4 py-2 bg-nebula-500 hover:bg-nebula-400 rounded-lg text-white"
                      >
                        保存
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-white">{sub.name}</h3>
                        <span className={`tag-pill ${
                          sub.status === 'approved' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                          sub.status === 'rejected' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                          'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                        }`}>
                          {sub.status === 'approved' ? '已通过' :
                           sub.status === 'rejected' ? '已拒绝' :
                           '待审核'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{sub.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                        <span>{getCategoryLabel(sub.category)}</span>
                        <span>by {sub.author}</span>
                        <span>v{sub.version}</span>
                        {sub.fileSize && <span>{formatFileSize(sub.fileSize)}</span>}
                        <span>{new Date(sub.createdAt).toLocaleDateString('zh-CN')}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {sub.status === 'pending' || sub.status === undefined ? (
                        <>
                          <button
                            onClick={() => handleApprove(sub.id)}
                           className="p-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg transition-colors"
                            title="通过"
                          >
                            <Check className="w-4 h-4 text-green-400" />
                          </button>
                          <button
                            onClick={() => handleReject(sub.id)}
                           className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                            title="拒绝"
                          >
                            <X className="w-4 h-4 text-red-400" />
                          </button>
                        </>
                      ) : (
                        <Link
                          to={`/pack/${sub.id}`}
                         className="p-2 bg-cosmic-500/20 hover:bg-cosmic-500/30 rounded-lg transition-colors"
                          title="查看"
                        >
                          <Eye className="w-4 h-4 text-cosmic-400" />
                        </Link>
                      )}
                      <button
                        onClick={() => handleEdit(sub)}
                       className="p-2 bg-nebula-500/20 hover:bg-nebula-500/30 rounded-lg transition-colors"
                        title="编辑"
                      >
                        <Edit2 className="w-4 h-4 text-nebula-400" />
                      </button>
                      <button
                        onClick={() => handleDelete(sub.id)}
                       className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
                    ))
                  )}
        </div>

        {/* All Packs Section */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-4">所有扩展包（包括内置）</h2>
          <div className="glass-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-space-800/60">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">名称</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">分类</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">作者</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">大小</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">下载量</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">评分</th>
                  <th className="px-4 py-3 text-left text-gray-400 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {allPacks.map((pack, i) => (
                  <tr key={pack.id} className="border-t border-white/5 hover:bg-space-800/30">
                    <td className="px-4 py-3 text-white">{pack.name}</td>
                    <td className="px-4 py-3 text-gray-400">{getCategoryLabel(pack.category)}</td>
                    <td className="px-4 py-3 text-gray-400">{pack.author}</td>
                    <td className="px-4 py-3 text-gray-400">{formatFileSize(pack.fileSize)}</td>
                    <td className="px-4 py-3 text-gray-400">{pack.downloadCount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className="text-star-400">{pack.rating} ★</span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => {
                          handleEdit(pack)
                          // If not in submissions, add it temporarily for editing
                         if (!submissions.find(s => s.id === pack.id)) {
                           const newSub = { ...pack, status: 'approved' }
                            setSubmissions(prev => [...prev, newSub])
                          }
                        }}
                       className="text-nebula-400 hover:text-nebula-300 mr-3"
                      >
                        编辑
                      </button>
                      <Link to={`/pack/${pack.id}`} className="text-cosmic-400 hover:text-cosmic-300">
                        查看
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const CATEGORIES = [
  { value: 'rocky', label: '岩石行星' },
  { value: 'gas_giant', label: '气态巨行星' },
  { value: 'star', label: '恒星' },
  { value: 'moon', label: '卫星' },
  { value: 'ice', label: '冰巨星' },
  { value: 'dwarf', label: '矮行星' },
  { value: 'system', label: '星系系统' },
]
