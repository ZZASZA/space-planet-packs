import { motion } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
import { Users, Rocket } from 'lucide-react'

export default function WebsiteIntro() {
  const { t, language } = useLanguage()

  const authors = [
    {
      name: 'SFS-Hakino',
      role: '主要开发者',
      roleEn: 'Lead Developer',
      gradient: 'from-indigo-500 to-purple-600',
    },
    {
      name: 'SDSA 屑群主',
      role: '社区管理',
      roleEn: 'Community Manager',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Chakela',
      role: '内容设计',
      roleEn: 'Content Designer',
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      name: 'SFS.OL',
      role: '技术支持',
      roleEn: 'Technical Support',
      gradient: 'from-amber-500 to-orange-500',
    },
  ]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6"
          >
            <Users className="w-5 h-5 text-white" />
            <span className="text-white font-medium">
              {language === 'zh' ? '开发团队' : 'Development Team'}
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            {language === 'zh' ? '遇见我们的创作者' : 'Meet Our Creators'}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {language === 'zh' 
              ? '由热情的 SFS 玩家和开发者组成的团队，为您带来优质的扩展包体验' 
              : 'A team of passionate SFS players and developers bringing you quality extension packs'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {authors.map((author, index) => (
            <motion.div
              key={author.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-8 text-center group cursor-pointer"
            >
              <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${author.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                {author.name}
              </h3>
              <p className="text-sm text-slate-500">
                {language === 'zh' ? author.role : author.roleEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
