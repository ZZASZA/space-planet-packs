import { useLanguage } from '../../contexts/LanguageContext'
import { Rocket, Heart } from 'lucide-react'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium text-slate-700">SFS-SDSA</span>
            </div>

            <p className="text-sm text-slate-500">{t.footer.copyright}</p>

            <div className="flex items-center gap-1 text-sm text-slate-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
              <span>for SFS players</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
