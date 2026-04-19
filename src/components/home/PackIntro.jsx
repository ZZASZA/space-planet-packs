import { motion } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
import { useGameData } from '../../contexts/GameDataContext'
import { Check, Package, Zap, Star, Sparkles } from 'lucide-react'

export default function PackIntro() {
  const { t, language } = useLanguage()
  const { pack } = useGameData()

  const features = t.home.packIntro.features

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-card p-10 relative overflow-hidden group">
              {/* Animated background glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl group-hover:blur-xl transition-all duration-500" />

              <div className="relative">
                <motion.div 
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/30"
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Package className="w-12 h-12 text-white" />
                </motion.div>

                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-medium text-indigo-600">Featured Pack</span>
                </div>

                <h3 className="text-3xl font-bold text-slate-800 mb-4">
                  {language === 'zh' ? pack.name : pack.nameEn}
                </h3>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {language === 'zh' ? pack.description : pack.descriptionEn}
                </p>

                <div className="flex items-center gap-6 pt-4 border-t border-slate-200/50">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.round(pack.rating)
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-slate-700">{pack.rating}</span>
                    <span className="text-slate-400 text-sm">({pack.ratingCount})</span>
                  </div>
                  <div className="w-px h-6 bg-slate-300" />
                  <div className="flex items-center gap-2 text-slate-600">
                    <Zap className="w-5 h-5 text-indigo-500" />
                    <span className="font-medium">{pack.versions.length} 版本</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-4">
              <Package className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">Extension Overview</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 drop-shadow-lg">
              {t.home.packIntro.title}
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              {t.home.packIntro.description}
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-emerald-300" />
                  </div>
                  <span className="text-white font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              {(language === 'zh' ? pack.tags : pack.tagsEn).map((tag) => (
                <span key={tag} className="glass-badge bg-white/30 text-white border-white/40">
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
