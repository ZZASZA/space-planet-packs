import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
import { useGameData } from '../../contexts/GameDataContext'
import { getFile } from '../../utils/fileStorage'
import { Download, Calendar, FileText, Star, ChevronDown, Check, Rocket, Clock } from 'lucide-react'

export default function LatestVersion() {
  const { t, language } = useLanguage()
  const { pack, getVersionDownloadCount, dispatch } = useGameData()
  const [selectedVersion, setSelectedVersion] = useState(pack.versions.find(v => v.isLatest) || pack.versions[0])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    
    try {
      // 静态文件下载 (public/downloads/ 中的文件)
      if (selectedVersion.downloadUrl && selectedVersion.downloadUrl.startsWith('/downloads/')) {
        const link = document.createElement('a')
        link.href = selectedVersion.downloadUrl
        const fileName = selectedVersion.fileName || `extension-pack-${selectedVersion.version}.zip`
        link.download = fileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        dispatch({ type: 'INCREMENT_DOWNLOAD', payload: { versionId: selectedVersion.version } })
        setIsDownloading(false)
        return
      }

      // IndexedDB 中的文件 (管理后台上传的)
      if (selectedVersion.downloadUrl && selectedVersion.downloadUrl.startsWith('ge_file_')) {
        const fileRecord = await getFile(selectedVersion.downloadUrl)
        if (fileRecord && fileRecord.fileData) {
          fetch(fileRecord.fileData)
            .then(res => res.blob())
            .then(blob => {
              const url = window.URL.createObjectURL(blob)
              const link = document.createElement('a')
              link.href = url
              const fileName = fileRecord.fileName || selectedVersion.fileName || `extension-pack-${selectedVersion.version}.zip`
              link.download = fileName
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
              window.URL.revokeObjectURL(url)
              
              dispatch({ type: 'INCREMENT_DOWNLOAD', payload: { versionId: selectedVersion.version } })
              setIsDownloading(false)
            })
            .catch(err => {
              console.error('Download error:', err)
              alert(language === 'zh' ? '下载失败，请重试' : 'Download failed, please try again')
              setIsDownloading(false)
            })
          return
        } else {
          alert(language === 'zh' ? '文件不存在，请重新上传' : 'File not found, please re-upload')
          setIsDownloading(false)
          return
        }
      }
      
      // 没有可用文件
      dispatch({ type: 'INCREMENT_DOWNLOAD', payload: { versionId: selectedVersion.version } })
      setIsDownloading(false)
      alert(`${language === 'zh' ? '该版本暂无下载文件' : 'No file available for this version'}`)
    } catch (error) {
      console.error('Download error:', error)
      setIsDownloading(false)
      alert(language === 'zh' ? '下载出错，请稍后重试' : 'Download error, please try again later')
    }
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US')
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6"
          >
            <Rocket className="w-4 h-4 text-white" />
            <span className="text-white font-medium">Latest Release</span>
          </motion.div>

          <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
            {t.home.latestVersion.title}
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
            {language === 'zh' ? pack.longDescription : pack.longDescriptionEn}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card p-8 sm:p-10"
        >
          {/* Version Selector */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              {t.home.download.selectVersion}
            </label>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full glass-input flex items-center justify-between text-left hover:bg-white/80 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedVersion.type === 'stable'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-500 text-white'
                  }`}>
                    {language === 'zh' ? selectedVersion.typeLabel : selectedVersion.typeLabelEn}
                  </span>
                  <span className="font-bold text-lg text-slate-800">{selectedVersion.version}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute z-20 w-full mt-2 glass-card overflow-hidden shadow-2xl"
                  >
                    {pack.versions.map((version) => (
                      <button
                        key={version.version}
                        onClick={() => {
                          setSelectedVersion(version)
                          setIsDropdownOpen(false)
                        }}
                        className={`w-full px-5 py-4 flex items-center gap-3 hover:bg-white/60 transition-all ${
                          selectedVersion.version === version.version ? 'bg-indigo-50' : ''
                        }`}
                      >
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          version.type === 'stable'
                            ? 'bg-emerald-500 text-white'
                            : 'bg-amber-500 text-white'
                        }`}>
                          {language === 'zh' ? version.typeLabel : version.typeLabelEn}
                        </span>
                        <span className="font-semibold text-slate-800">{version.version}</span>
                        {selectedVersion.version === version.version && (
                          <Check className="w-5 h-5 text-indigo-500 ml-auto" />
                        )}
                        {version.isLatest && (
                          <span className="ml-2 px-2 py-0.5 bg-indigo-500/10 text-indigo-600 text-xs font-medium rounded-full">
                            {language === 'zh' ? '最新' : 'Latest'}
                          </span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p className="mt-3 text-sm text-slate-500 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              {selectedVersion.type === 'stable'
                ? t.home.download.stableDesc
                : t.home.download.betaDesc}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={FileText}
              value={selectedVersion.version}
              label={t.home.latestVersion.version}
              color="from-blue-500 to-cyan-500"
            />
            <StatCard
              icon={Calendar}
              value={formatDate(selectedVersion.releaseDate)}
              label={t.home.latestVersion.releaseDate}
              color="from-purple-500 to-pink-500"
            />
            <StatCard
              icon={Download}
              value={getVersionDownloadCount(selectedVersion.version).toLocaleString()}
              label={t.home.latestVersion.downloadCount}
              color="from-emerald-500 to-teal-500"
            />
            <StatCard
              icon={Star}
              value={pack.rating}
              label={t.home.latestVersion.rating}
              color="from-amber-500 to-orange-500"
            />
          </div>

          {/* Changelog */}
          <motion.div 
            className="mb-8 p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-bold text-slate-700 uppercase tracking-wide">{t.home.latestVersion.changelog}</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              {language === 'zh' ? selectedVersion.changelog : selectedVersion.changelogEn}
            </p>
          </motion.div>

          {/* Download Button */}
          <motion.button
            onClick={handleDownload}
            disabled={isDownloading}
            whileHover={{ scale: isDownloading ? 1 : 1.02 }}
            whileTap={{ scale: isDownloading ? 1 : 0.98 }}
            className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl ${
              isDownloading
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:shadow-2xl hover:shadow-indigo-500/40'
            } text-white`}
          >
            {isDownloading ? (
              <>
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                {language === 'zh' ? '下载中...' : 'Downloading...'}
              </>
            ) : (
              <>
                <Download className="w-6 h-6" />
                {t.home.download.downloadBtn}
                <span className="text-base opacity-80 font-normal">({formatFileSize(selectedVersion.fileSize)})</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

// Stat Card Component
function StatCard({ icon: Icon, value, label, color }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.05 }}
      className="p-5 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-center hover:shadow-lg transition-all"
    >
      <div className={`w-10 h-10 mx-auto mb-3 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="text-2xl font-bold text-slate-800 mb-1">{value}</div>
      <div className="text-xs text-slate-500 font-medium">{label}</div>
    </motion.div>
  )
}

// Sparkles icon component
function Sparkles({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  )
}
