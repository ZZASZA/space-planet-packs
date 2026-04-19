import WebsiteIntro from '../components/home/WebsiteIntro'
import PackIntro from '../components/home/PackIntro'
import LatestVersion from '../components/home/LatestVersion'
import ReviewsSection from '../components/home/ReviewsSection'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 模块1: 网站介绍 */}
      <WebsiteIntro />

      {/* 模块2: 扩展包介绍 */}
      <PackIntro />

      {/* 模块3: 最新版本 + 下载 */}
      <LatestVersion />

      {/* 评分和评价 */}
      <ReviewsSection />
    </div>
  )
}
