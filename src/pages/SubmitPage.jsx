import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../utils/constants'
import { generateId } from '../utils/helpers'
import { savePackImages, checkStorageSpace } from '../utils/imageUpload'

export default function SubmitPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    author: '',
    version: '1.0.0',
    description: '',
    longDescription: '',
    category: '',
    tags: '',
    fileSize: '',
   compatibility: [],
   color: '#6366f1',
  })
  const [images, setImages] = useState([])
  const [thumbnail, setThumbnail] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
   const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCategoryChange = (e) => {
    setFormData(prev => ({ ...prev, category: e.target.value }))
  }

  const handleTagChange = (e) => {
    setFormData(prev => ({ ...prev, tags: e.target.value }))
  }

  const handleCompatibilityToggle = (compat) => {
    setFormData(prev => ({
      ...prev,
     compatibility: prev.compatibility.includes(compat)
        ? prev.compatibility.filter(c => c !== compat)
        : [...prev.compatibility, compat]
    }))
  }

  const handleImageUpload = (e, isThumbnail = false) => {
   const files = Array.from(e.target.files)
   if (isThumbnail && files.length > 0) {
     const file = files[0]
     if (file.size > 2 * 1024 * 1024) {
        alert('图片大小不能超过 2MB')
       return
      }
     const reader = new FileReader()
     reader.onload = (event) => {
        setThumbnail({
          file,
          preview: event.target.result,
          name: file.name
        })
      }
     reader.readAsDataURL(file)
    } else if (!isThumbnail) {
     const validFiles = files.filter(f => f.size <= 2 * 1024 * 1024)
     if (validFiles.length < files.length) {
        alert(`已跳过 ${files.length - validFiles.length} 个超过 2MB 的文件`)
      }
     const newImages = validFiles.map(file => ({
        file,
        preview: null,
        name: file.name
      }))
      setImages(prev => [...prev, ...newImages])
      
      newImages.forEach((img, i) => {
       const reader = new FileReader()
       reader.onload = (event) => {
          setImages(prev => prev.map((item, idx) => 
            idx === prev.length - newImages.length + i 
              ? { ...item, preview: event.target.result }
              : item
          ))
        }
       reader.readAsDataURL(file)
      })
    }
  }

  const removeImage = (index, isThumbnail = false) => {
   if (isThumbnail) {
      setThumbnail(null)
    } else {
      setImages(prev => prev.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
   if (!formData.name || !formData.author || !formData.category) {
      alert('请填写必填项')
     return
    }

   const storage = checkStorageSpace()
   if (parseFloat(storage.percentage) > 80) {
     if (!confirm(`存储空间已使用 ${storage.percentage}%，继续上传可能失败。是否继续？`)) {
       return
      }
    }

    setSubmitting(true)

    try {
     const submission = {
        id: generateId(),
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        fileSize: parseInt(formData.fileSize) || 0,
        images: images.map(img => img.name),
       thumbnail: thumbnail?.name || '',
        downloadUrl: '#',
        downloadCount: 0,
        rating: 0,
        ratingCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        featured: false,
        status: 'pending'
      }

     const existingSubmissions = JSON.parse(localStorage.getItem('sfs_submissions') || '[]')
     existingSubmissions.push(submission)
      localStorage.setItem('sfs_submissions', JSON.stringify(existingSubmissions))

     if (thumbnail || images.length > 0) {
        await savePackImages(submission.id, thumbnail, images)
      }

      setSubmitting(false)
      setSubmitted(true)
    } catch (error) {
     console.error('提交失败:', error)
      alert('提交失败：' + error.message)
      setSubmitting(false)
    }
  }

  if (submitted) {
   return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
         className="glass-card p-8"
        >
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">提交成功！</h2>
          <p className="text-gray-400 mb-6">
            你的扩展包已提交，等待管理员审核。<br/>
            审核通过后将显示在浏览页面中。
          </p>
          <button
            onClick={() => navigate('/browse')}
           className="glow-button inline-block"
          >
            返回浏览
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">提交扩展包</h1>
        <p className="text-gray-400 mb-8">填写以下信息来提交你的星球扩展包</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">基本信息</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  名称 <span className="text-red-400">*</span>
                </label>
                <input
                 type="text"
                  name="name"
                 value={formData.name}
                  onChange={handleInputChange}
                 className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
                 placeholder="如：开普勒 -22b"
                 required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  作者 <span className="text-red-400">*</span>
                </label>
                <input
                 type="text"
                  name="author"
                 value={formData.author}
                  onChange={handleInputChange}
                 className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
                 placeholder="你的名字或昵称"
                 required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  版本号
                </label>
                <input
                 type="text"
                  name="version"
                 value={formData.version}
                  onChange={handleInputChange}
                 className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
                 placeholder="1.0.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  分类 <span className="text-red-400">*</span>
                </label>
                <select
                  name="category"
                 value={formData.category}
                  onChange={handleCategoryChange}
                 className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
                 required
                >
                  <option value="">选择分类</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                简短描述
              </label>
              <textarea
                name="description"
               value={formData.description}
                onChange={handleInputChange}
                rows={2}
                maxLength={200}
               className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50 resize-none"
               placeholder="一句话介绍这个扩展包（最多 200 字）"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                详细介绍
              </label>
              <textarea
                name="longDescription"
               value={formData.longDescription}
                onChange={handleInputChange}
                rows={6}
                maxLength={2000}
               className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50 resize-none"
               placeholder="详细描述这个扩展包的特点、科学背景等（最多 2000 字）"
              />
            </div>
          </div>

          {/* Tags & Compatibility */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">标签与兼容性</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                标签
              </label>
              <input
               type="text"
                name="tags"
               value={formData.tags}
                onChange={handleTagChange}
               className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
               placeholder="用逗号分隔，如：宜居带，类地行星，系外行星"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                兼容的模拟器
              </label>
              <div className="flex flex-wrap gap-2">
                {['SpaceEngine', 'Universe Sandbox', 'Spaceflight Simulator', '通用'].map(compat => (
                  <button
                    key={compat}
                   type="button"
                    onClick={() => handleCompatibilityToggle(compat)}
                   className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      formData.compatibility.includes(compat)
                        ? 'bg-nebula-500/20 border-nebula-500/50 text-nebula-300'
                        : 'bg-space-800/60 border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {compat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">图片上传</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                缩略图
              </label>
              <div className="flex items-center gap-4">
                {thumbnail ? (
                  <div className="relative w-32 h-20 rounded-lg overflow-hidden border border-white/10">
                    <img src={thumbnail.preview} alt="Thumbnail" className="w-full h-full object-cover" />
                    <button
                     type="button"
                      onClick={() => removeImage(0, true)}
                     className="absolute top-1 right-1 bg-red-500/80 rounded-full p-1 hover:bg-red-500"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-2 px-4 py-2 bg-space-700/60 border border-white/10 rounded-lg cursor-pointer hover:border-nebula-500/50 transition-colors">
                    <ImageIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">选择缩略图</span>
                    <input
                     type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, true)}
                     className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                详情图片（可选）
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {images.map((img, i) => (
                  <div key={i} className="relative w-20 h-14 rounded-lg overflow-hidden border border-white/10">
                    {img.preview ? (
                      <>
                        <img src={img.preview} alt={img.name} className="w-full h-full object-cover" />
                        <button
                         type="button"
                          onClick={() => removeImage(i)}
                         className="absolute top-0.5 right-0.5 bg-red-500/80 rounded-full p-0.5 hover:bg-red-500"
                        >
                          <X className="w-2.5 h-2.5 text-white" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-space-800">
                        <span className="text-xs text-gray-500 truncate px-1">{img.name}</span>
                      </div>
                    )}
                  </div>
                ))}
                <label className="flex items-center gap-2 px-3 py-1.5 bg-space-700/60 border border-white/10 rounded-lg cursor-pointer hover:border-nebula-500/50 transition-colors">
                  <Upload className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-400">添加图片</span>
                  <input
                   type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e)}
                   className="hidden"
                  />
                </label>
              </div>
              <p className="text-xs text-gray-500">支持 JPG、PNG 格式，单张不超过 2MB</p>
            </div>
          </div>

          {/* File Size & Color */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">其他设置</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  文件大小 (字节)
                </label>
                <input
                 type="number"
                  name="fileSize"
                 value={formData.fileSize}
                  onChange={handleInputChange}
                 className="w-full bg-space-800/80 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-nebula-500/50"
                 placeholder="如：52428800 (约 50MB)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  星球颜色
                </label>
                <input
                 type="color"
                  name="color"
                 value={formData.color}
                  onChange={handleInputChange}
                 className="w-full h-10 bg-space-800/80 border border-white/10 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <button
             type="button"
              onClick={() => navigate(-1)}
             className="px-6 py-2.5 bg-space-800/60 border border-white/10 rounded-lg text-gray-300 hover:bg-space-700 transition-colors"
            >
              取消
            </button>
            <button
             type="submit"
              disabled={submitting}
             className="glow-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? '提交中...' : '提交扩展包'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
