import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'
import { useGameData } from '../contexts/GameDataContext'
import { saveFile, deleteFile } from '../utils/fileStorage'
import {
  Lock, User, LogIn, Upload, FileText, Star, Download, Trash2, Plus, X,
  Calendar, Edit3, Save, MessageCircle, LogOut, Package, Globe, Rocket,
  CheckCircle, AlertCircle
} from 'lucide-react'

// ========== 登录表单 ==========
function LoginForm() {
  const { t, language } = useLanguage()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    setTimeout(() => {
      const result = login(username, password)
      if (!result.success) setError(result.error)
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">{t.admin.login}</h1>
          <p className="text-sm text-slate-500 mt-2">
            {language === 'zh' ? '请输入管理员账号' : 'Please enter admin credentials'}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">{t.admin.username}</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                className="glass-input w-full pl-10" placeholder={t.admin.username} required autoComplete="off" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">{t.admin.password}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="glass-input w-full pl-10" placeholder="••••••••" required />
            </div>
          </div>
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />{error}
            </motion.div>
          )}
          <button type="submit" disabled={isLoading}
            className="w-full glass-button-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50">
            {isLoading
              ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : <><LogIn className="w-5 h-5" />{t.admin.loginBtn}</>}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

// ========== 添加版本模态框 ==========
function AddVersionModal({ isOpen, onClose, onAdd }) {
  const { language } = useLanguage()
  const [version, setVersion] = useState('')
  const [type, setType] = useState('stable')
  const [changelog, setChangelog] = useState('')
  const [fileSize, setFileSize] = useState('')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef(null)

  const MAX_FILE_SIZE = 200 * 1024 * 1024 // 200MB

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const ext = file.name.split('.').pop().toLowerCase()
    if (!['zip', '7z'].includes(ext)) {
      alert(language === 'zh' ? '仅支持 .zip 和 .7z 格式' : 'Only .zip and .7z files are supported')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      alert(language === 'zh' ? `文件大小超过200MB限制 (当前: ${formatFileSize(file.size)})` : `File exceeds 200MB limit (current: ${formatFileSize(file.size)})`)
      return
    }
    setUploadedFile(file)
    setFileSize(file.size.toString())
  }

  const handleSubmit = async () => {
    if (!version.trim()) return

    // 如果有上传文件，使用 IndexedDB 存储
    if (uploadedFile) {
      setIsUploading(true)
      try {
        const reader = new FileReader()
        reader.onload = async (e) => {
          const dataUrl = e.target.result
          const fileKey = `ge_file_${version.trim().replace(/\./g, '_')}`
          
          try {
            // 使用 IndexedDB 存储文件
            await saveFile(fileKey, dataUrl, uploadedFile.name, uploadedFile.size)

            const newVersion = {
              version: version.trim(),
              type,
              typeLabel: type === 'stable' ? '正式版' : '测试版',
              typeLabelEn: type === 'stable' ? 'Stable' : 'Beta',
              releaseDate: new Date().toISOString().split('T')[0],
              changelog: changelog.trim() || (language === 'zh' ? '新版本发布' : 'New release'),
              changelogEn: changelog.trim() || 'New release',
              fileSize: parseInt(fileSize) || uploadedFile.size,
              downloadUrl: fileKey,
              fileName: uploadedFile.name,
              downloadCount: 0,
              isLatest: false,
            }
            onAdd(newVersion)
            resetForm()
            onClose()
          } catch (err) {
            console.error('Save file error:', err)
            alert(language === 'zh' ? '文件保存失败，请重试' : 'Failed to save file, please try again')
          } finally {
            setIsUploading(false)
          }
        }
        reader.readAsDataURL(uploadedFile)
      } catch (err) {
        console.error('Read file error:', err)
        setIsUploading(false)
        alert(language === 'zh' ? '文件读取失败' : 'Failed to read file')
      }
    } else {
      const newVersion = {
        version: version.trim(),
        type,
        typeLabel: type === 'stable' ? '正式版' : '测试版',
        typeLabelEn: type === 'stable' ? 'Stable' : 'Beta',
        releaseDate: new Date().toISOString().split('T')[0],
        changelog: changelog.trim() || (language === 'zh' ? '新版本发布' : 'New release'),
        changelogEn: changelog.trim() || 'New release',
        fileSize: parseInt(fileSize) || 52428800,
        downloadUrl: '#',
        downloadCount: 0,
        isLatest: false,
      }
      onAdd(newVersion)
      resetForm()
      onClose()
    }
  }

  const resetForm = () => {
    setVersion('')
    setType('stable')
    setChangelog('')
    setFileSize('')
    setUploadedFile(null)
    setIsUploading(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }} className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800">
            {language === 'zh' ? '添加新版本' : 'Add New Version'}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-500" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              {language === 'zh' ? '版本号 *' : 'Version Number *'}
            </label>
            <input type="text" value={version} onChange={(e) => setVersion(e.target.value)}
              placeholder="1.0.0" className="glass-input w-full" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              {language === 'zh' ? '版本类型' : 'Version Type'}
            </label>
            <div className="flex gap-2">
              <button onClick={() => setType('stable')}
                className={`flex-1 py-2 px-4 rounded-xl font-medium transition-all ${type === 'stable' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25' : 'bg-white/50 text-slate-600 hover:bg-white/70'}`}>
                {language === 'zh' ? '正式版' : 'Stable'}
              </button>
              <button onClick={() => setType('beta')}
                className={`flex-1 py-2 px-4 rounded-xl font-medium transition-all ${type === 'beta' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25' : 'bg-white/50 text-slate-600 hover:bg-white/70'}`}>
                {language === 'zh' ? '测试版' : 'Beta'}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              {language === 'zh' ? '上传文件 (.zip / .7z)' : 'Upload File (.zip / .7z)'}
            </label>
            <input type="file" ref={fileInputRef} accept=".zip,.7z" onChange={handleFileChange} className="hidden" />
            <button onClick={() => fileInputRef.current?.click()}
              className="w-full p-4 border-2 border-dashed border-slate-300 rounded-xl text-center hover:border-indigo-400 hover:bg-indigo-50/50 transition-all">
              {uploadedFile ? (
                <div className="flex items-center justify-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-slate-700 font-medium">{uploadedFile.name}</span>
                  <span className="text-slate-400 text-sm">({formatFileSize(uploadedFile.size)})</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="w-8 h-8 text-slate-400" />
                  <span className="text-slate-500 text-sm">
                    {language === 'zh' ? '点击选择文件或拖拽到此处' : 'Click to select or drag file here'}
                  </span>
                  <span className="text-slate-400 text-xs">
                    {language === 'zh' ? '支持 .zip 和 .7z 格式' : 'Supports .zip and .7z formats'}
                  </span>
                </div>
              )}
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              {language === 'zh' ? '更新日志' : 'Changelog'}
            </label>
            <textarea value={changelog} onChange={(e) => setChangelog(e.target.value)} rows={3}
              placeholder={language === 'zh' ? '描述新版本的改动...' : 'Describe changes...'}
              className="glass-input w-full resize-none" />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 glass-button py-2.5">
            {language === 'zh' ? '取消' : 'Cancel'}
          </button>
          <button onClick={handleSubmit} disabled={!version.trim()}
            className="flex-1 glass-button-primary py-2.5 disabled:opacity-50">
            {language === 'zh' ? '添加' : 'Add'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ========== 编辑内容模态框 ==========
function EditContentModal({ isOpen, onClose, onSave, language }) {
  const { pack } = useGameData()
  const [form, setForm] = useState({
    name: pack.name || '',
    nameEn: pack.nameEn || '',
    author: pack.author || '',
    authorEn: pack.authorEn || '',
    description: pack.description || '',
    descriptionEn: pack.descriptionEn || '',
    longDescription: pack.longDescription || '',
    longDescriptionEn: pack.longDescriptionEn || '',
    category: pack.category || '',
    tags: (pack.tags || []).join(', '),
    tagsEn: (pack.tagsEn || []).join(', '),
    features: (pack.features || []).join('\n'),
    featuresEn: (pack.featuresEn || []).join('\n'),
  })

  const handleSave = () => {
    onSave({
      name: form.name,
      nameEn: form.nameEn,
      author: form.author,
      authorEn: form.authorEn,
      description: form.description,
      descriptionEn: form.descriptionEn,
      longDescription: form.longDescription,
      longDescriptionEn: form.longDescriptionEn,
      category: form.category,
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
      tagsEn: form.tagsEn.split(',').map(s => s.trim()).filter(Boolean),
      features: form.features.split('\n').map(s => s.trim()).filter(Boolean),
      featuresEn: form.featuresEn.split('\n').map(s => s.trim()).filter(Boolean),
    })
    onClose()
  }

  if (!isOpen) return null

  const Field = ({ label, value, field, textarea }) => (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          rows={3} className="glass-input w-full resize-none text-sm" />
      ) : (
        <input type="text" value={value} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          className="glass-input w-full text-sm" />
      )}
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800">
            {language === 'zh' ? '编辑网站内容' : 'Edit Website Content'}
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-500" /></button>
        </div>

        <div className="space-y-4">
          <div className="p-3 bg-indigo-50 rounded-xl mb-2">
            <p className="text-sm text-indigo-700 font-medium flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {language === 'zh' ? '中文内容' : 'Chinese Content'}
            </p>
          </div>
          <Field label={language === 'zh' ? '名称 (中文)' : 'Name (Chinese)'} value={form.name} field="name" />
          <Field label={language === 'zh' ? '作者 (中文)' : 'Author (Chinese)'} value={form.author} field="author" />
          <Field label={language === 'zh' ? '简介 (中文)' : 'Description (Chinese)'} value={form.description} field="description" textarea />
          <Field label={language === 'zh' ? '详细介绍 (中文)' : 'Long Description (Chinese)'} value={form.longDescription} field="longDescription" textarea />
          <Field label={language === 'zh' ? '标签 (逗号分隔)' : 'Tags (comma separated)'} value={form.tags} field="tags" />
          <Field label={language === 'zh' ? '特性列表 (每行一个)' : 'Features (one per line)'} value={form.features} field="features" textarea />

          <div className="p-3 bg-purple-50 rounded-xl mb-2 mt-6">
            <p className="text-sm text-purple-700 font-medium flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {language === 'zh' ? '英文内容' : 'English Content'}
            </p>
          </div>
          <Field label={language === 'zh' ? '名称 (英文)' : 'Name (English)'} value={form.nameEn} field="nameEn" />
          <Field label={language === 'zh' ? '作者 (英文)' : 'Author (English)'} value={form.authorEn} field="authorEn" />
          <Field label={language === 'zh' ? '简介 (英文)' : 'Description (English)'} value={form.descriptionEn} field="descriptionEn" textarea />
          <Field label={language === 'zh' ? '详细介绍 (英文)' : 'Long Description (English)'} value={form.longDescriptionEn} field="longDescriptionEn" textarea />
          <Field label={language === 'zh' ? '标签 (英文, 逗号分隔)' : 'Tags English (comma separated)'} value={form.tagsEn} field="tagsEn" />
          <Field label={language === 'zh' ? '特性列表 (英文, 每行一个)' : 'Features English (one per line)'} value={form.featuresEn} field="featuresEn" textarea />

          <div className="p-3 bg-emerald-50 rounded-xl mb-2 mt-6">
            <p className="text-sm text-emerald-700 font-medium flex items-center gap-2">
              <Package className="w-4 h-4" />
              {language === 'zh' ? '其他信息' : 'Other Info'}
            </p>
          </div>
          <Field label={language === 'zh' ? '分类' : 'Category'} value={form.category} field="category" />
        </div>

        <div className="flex gap-3 mt-6 sticky bottom-0 bg-white/80 backdrop-blur-sm py-3 -mx-6 px-6 rounded-b-2xl">
          <button onClick={onClose} className="flex-1 glass-button py-2.5">
            {language === 'zh' ? '取消' : 'Cancel'}
          </button>
          <button onClick={handleSave} className="flex-1 glass-button-primary py-2.5 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            {language === 'zh' ? '保存所有更改' : 'Save All Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ========== 管理面板 ==========
function AdminDashboard() {
  const { t, language } = useLanguage()
  const { logout } = useAuth()
  const { pack, comments, getTotalDownloads, getAverageRating, getRatingCount, dispatch } = useGameData()
  const [activeTab, setActiveTab] = useState('overview')
  const [isAddVersionOpen, setIsAddVersionOpen] = useState(false)
  const [isEditContentOpen, setIsEditContentOpen] = useState(false)

  const handleAddVersion = (newVersion) => {
    dispatch({ type: 'ADD_VERSION', payload: { version: newVersion } })
  }

  const handleDeleteVersion = async (versionId) => {
    if (!confirm(language === 'zh' ? '确定要删除这个版本吗？' : 'Delete this version?')) return
    const updatedVersions = pack.versions.filter(v => v.version !== versionId)
    // 删除关联文件 (IndexedDB)
    const ver = pack.versions.find(v => v.version === versionId)
    if (ver && ver.downloadUrl && ver.downloadUrl.startsWith('ge_file_')) {
      try {
        await deleteFile(ver.downloadUrl)
      } catch (err) {
        console.error('Delete file error:', err)
      }
    }
    const updatedPack = { ...pack, versions: updatedVersions }
    dispatch({ type: 'UPDATE_PACK', payload: { pack: updatedPack } })
  }

  const handleSaveContent = (updates) => {
    dispatch({ type: 'UPDATE_PACK', payload: { pack: updates } })
  }

  const handleDeleteComment = (commentId) => {
    if (!confirm(language === 'zh' ? '确定删除此评论？' : 'Delete this comment?')) return
    dispatch({ type: 'DELETE_COMMENT', payload: { commentId } })
  }

  const stats = [
    { icon: Download, label: t.admin.stats.totalDownloads, value: getTotalDownloads().toLocaleString(), color: 'from-blue-500 to-cyan-500' },
    { icon: Star, label: t.admin.stats.avgRating, value: getAverageRating(), color: 'from-amber-500 to-orange-500' },
    { icon: FileText, label: t.admin.stats.totalReviews, value: getRatingCount().toLocaleString(), color: 'from-emerald-500 to-teal-500' },
  ]

  const tabs = [
    { id: 'overview', label: language === 'zh' ? '概览' : 'Overview' },
    { id: 'content', label: language === 'zh' ? '内容编辑' : 'Content' },
    { id: 'versions', label: language === 'zh' ? '版本管理' : 'Versions' },
    { id: 'reviews', label: language === 'zh' ? '评价管理' : 'Reviews' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">{t.admin.title}</h1>
            <p className="text-slate-500 mt-1">
              {language === 'zh' ? '管理扩展包和查看统计数据' : 'Manage extension packs and view statistics'}
            </p>
          </div>
          <button onClick={logout} className="glass-button flex items-center gap-2 hover:bg-red-50 hover:text-red-600">
            <LogOut className="w-4 h-4" />{t.admin.logout}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} className="glass-card p-6 hover:shadow-xl transition-shadow">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-slate-800">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25' : 'bg-white/50 text-slate-600 hover:bg-white/70'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }} className="glass-card p-6">

            {/* ===== 概览 ===== */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-500" />
                  {language === 'zh' ? '扩展包信息' : 'Extension Info'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoCard label={language === 'zh' ? '名称' : 'Name'} value={language === 'zh' ? pack.name : pack.nameEn} />
                  <InfoCard label={language === 'zh' ? '作者' : 'Author'} value={language === 'zh' ? pack.author : pack.authorEn} />
                  <InfoCard label={language === 'zh' ? '分类' : 'Category'} value={pack.category} />
                  <InfoCard label={language === 'zh' ? '版本数量' : 'Versions'} value={pack.versions.length.toString()} />
                </div>
              </div>
            )}

            {/* ===== 内容编辑 ===== */}
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-indigo-500" />
                    {language === 'zh' ? '网站内容管理' : 'Content Management'}
                  </h3>
                  <button onClick={() => setIsEditContentOpen(true)}
                    className="glass-button-primary flex items-center gap-2 text-sm">
                    <Edit3 className="w-4 h-4" />
                    {language === 'zh' ? '编辑所有内容' : 'Edit All Content'}
                  </button>
                </div>

                <div className="space-y-4">
                  <ContentRow label={language === 'zh' ? '扩展包名称' : 'Pack Name'} value={language === 'zh' ? pack.name : pack.nameEn} />
                  <ContentRow label={language === 'zh' ? '作者' : 'Author'} value={language === 'zh' ? pack.author : pack.authorEn} />
                  <ContentRow label={language === 'zh' ? '简介' : 'Description'} value={language === 'zh' ? pack.description : pack.descriptionEn} />
                  <ContentRow label={language === 'zh' ? '详细介绍' : 'Long Description'} value={language === 'zh' ? pack.longDescription : pack.longDescriptionEn} />
                  <ContentRow label={language === 'zh' ? '标签' : 'Tags'} value={(language === 'zh' ? pack.tags : pack.tagsEn || []).join(', ')} />
                  <ContentRow label={language === 'zh' ? '特性列表' : 'Features'} value={(pack.features || []).join(' / ') || (language === 'zh' ? '(使用默认值)' : '(using defaults)')} />
                  <ContentRow label={language === 'zh' ? '分类' : 'Category'} value={pack.category} />
                </div>
              </div>
            )}

            {/* ===== 版本管理 ===== */}
            {activeTab === 'versions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-500" />
                    {language === 'zh' ? '版本列表' : 'Version List'}
                  </h3>
                  <button onClick={() => setIsAddVersionOpen(true)}
                    className="glass-button-primary flex items-center gap-2 text-sm">
                    <Plus className="w-4 h-4" />
                    {language === 'zh' ? '添加版本' : 'Add Version'}
                  </button>
                </div>
                <div className="space-y-3">
                  {pack.versions.length === 0 && (
                    <div className="text-center py-12 text-slate-400">
                      <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      {language === 'zh' ? '暂无版本' : 'No versions yet'}
                    </div>
                  )}
                  {pack.versions.map((version, index) => (
                    <motion.div key={version.version} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-white/60 rounded-xl hover:bg-white/80 transition-all group">
                      <div className="flex items-center gap-4 flex-wrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${version.type === 'stable' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'}`}>
                          {language === 'zh' ? version.typeLabel : version.typeLabelEn}
                        </span>
                        <span className="font-medium text-slate-800">{version.version}</span>
                        {version.isLatest && <span className="glass-badge-primary text-xs">{language === 'zh' ? '最新' : 'Latest'}</span>}
                        {version.fileName && (
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Upload className="w-3 h-3" />{version.fileName}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <div className="text-xs text-slate-500">{new Date(version.releaseDate).toLocaleDateString()}</div>
                          <div className="text-xs text-slate-400">{formatFileSize(version.fileSize)}</div>
                        </div>
                        <button onClick={() => handleDeleteVersion(version.version)}
                          className="p-2 hover:bg-red-100 rounded-lg text-slate-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ===== 评价管理 ===== */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Star className="w-5 h-5 text-indigo-500" />
                  {language === 'zh' ? '用户评价' : 'User Reviews'}
                </h3>
                {comments.length === 0 ? (
                  <div className="text-center py-12 text-slate-400">
                    <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    {language === 'zh' ? '暂无评价' : 'No reviews yet'}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {comments.map((comment, index) => (
                      <motion.div key={comment.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 bg-white/60 rounded-xl hover:bg-white/80 transition-all group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-medium text-slate-800">{comment.userName}</span>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className={`w-3 h-3 ${star <= comment.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400">{new Date(comment.date).toLocaleDateString()}</span>
                            <button onClick={() => handleDeleteComment(comment.id)}
                              className="p-1.5 hover:bg-red-100 rounded-lg text-slate-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 ml-11">{comment.text}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isAddVersionOpen && (
          <AddVersionModal isOpen={isAddVersionOpen} onClose={() => setIsAddVersionOpen(false)} onAdd={handleAddVersion} />
        )}
        {isEditContentOpen && (
          <EditContentModal isOpen={isEditContentOpen} onClose={() => setIsEditContentOpen(false)}
            onSave={handleSaveContent} language={language} />
        )}
      </AnimatePresence>
    </div>
  )
}

// ========== 辅助组件 ==========
function InfoCard({ label, value }) {
  return (
    <div className="p-4 bg-white/60 rounded-xl hover:bg-white/80 transition-all">
      <div className="text-sm text-slate-500 mb-1">{label}</div>
      <div className="font-medium text-slate-800">{value}</div>
    </div>
  )
}

function ContentRow({ label, value }) {
  return (
    <div className="p-4 bg-white/50 rounded-xl">
      <div className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">{label}</div>
      <div className="text-slate-800">{value || '-'}</div>
    </div>
  )
}

function formatFileSize(bytes) {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

// ========== 导出 ==========
export default function AdminPage() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <AdminDashboard /> : <LoginForm />
}
