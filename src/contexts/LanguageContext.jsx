import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

const translations = {
  zh: {
    nav: {
      home: '首页',
      download: '下载',
      admin: '管理',
    },
    home: {
      websiteIntro: {
        title: 'SFS-SDSA中国社区扩展包网站',
        subtitle: '为SFS玩家提供高质量的扩展内容',
        description: '我们致力于为SFS游戏社区提供优质的扩展包下载服务。所有扩展包都经过严格测试，确保兼容性和稳定性。',
      },
      packIntro: {
        title: '扩展包介绍',
        description: '本扩展包为游戏添加了全新的内容和功能。适合想要扩展游戏体验的玩家。',
        features: ['全新星球', '优化性能'],
      },
      latestVersion: {
        title: '最新版本',
        stable: '正式版',
        beta: '测试版',
        version: '版本',
        releaseDate: '发布日期',
        downloadCount: '下载次数',
        rating: '评分',
        changelog: '更新日志',
      },
      download: {
        title: '下载扩展包',
        selectVersion: '选择版本',
        stableDesc: '稳定可靠的正式版本',
        betaDesc: '包含最新功能的测试版本',
        downloadBtn: '立即下载',
        size: '文件大小',
      },
    },
    common: {
      loading: '加载中...',
      error: '出错了',
      retry: '重试',
      cancel: '取消',
      confirm: '确认',
      save: '保存',
      delete: '删除',
      edit: '编辑',
      close: '关闭',
      back: '返回',
      search: '搜索',
      filter: '筛选',
      sort: '排序',
      all: '全部',
      none: '无',
      yes: '是',
      no: '否',
    },
    reviews: {
      title: '评分与评价',
      rating: '评分',
      writeReview: '写评价',
      yourRating: '你的评分',
      yourReview: '你的评价',
      submit: '提交评价',
      noReviews: '暂无评价',
      beFirst: '成为第一个评价的人',
    },
    admin: {
      title: '管理后台',
      login: '管理员登录',
      username: '用户名',
      password: '密码',
      loginBtn: '登录',
      logout: '退出登录',
      uploadFile: '上传文件',
      manageVersions: '管理版本',
      stats: {
        totalDownloads: '总下载量',
        totalReviews: '总评价数',
        avgRating: '平均评分',
      },
    },
    footer: {
      copyright: '© 2026 SFS-SDSA中国社区. 保留所有权利.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      download: 'Download',
      admin: 'Admin',
    },
    home: {
      websiteIntro: {
        title: 'SFS-SDSA Community Extension Pack',
        subtitle: 'Providing high-quality extensions for SFS players',
        description: 'We are dedicated to providing the SFS gaming community with quality extension pack downloads. All extensions are rigorously tested to ensure compatibility and stability.',
      },
      packIntro: {
        title: 'Extension Pack Introduction',
        description: 'This extension pack adds new content and features to the game. Perfect for players who want to expand their gaming experience.',
        features: ['New Planets', 'Optimized Performance'],
      },
      latestVersion: {
        title: 'Latest Version',
        stable: 'Stable',
        beta: 'Beta',
        version: 'Version',
        releaseDate: 'Release Date',
        downloadCount: 'Downloads',
        rating: 'Rating',
        changelog: 'Changelog',
      },
      download: {
        title: 'Download Extension',
        selectVersion: 'Select Version',
        stableDesc: 'Stable and reliable official version',
        betaDesc: 'Beta version with latest features',
        downloadBtn: 'Download Now',
        size: 'File Size',
      },
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      retry: 'Retry',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      back: 'Back',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      all: 'All',
      none: 'None',
      yes: 'Yes',
      no: 'No',
    },
    reviews: {
      title: 'Ratings & Reviews',
      rating: 'Rating',
      writeReview: 'Write a Review',
      yourRating: 'Your Rating',
      yourReview: 'Your Review',
      submit: 'Submit Review',
      noReviews: 'No reviews yet',
      beFirst: 'Be the first to review',
    },
    admin: {
      title: 'Admin Panel',
      login: 'Admin Login',
      username: 'Username',
      password: 'Password',
      loginBtn: 'Login',
      logout: 'Logout',
      uploadFile: 'Upload File',
      manageVersions: 'Manage Versions',
      stats: {
        totalDownloads: 'Total Downloads',
        totalReviews: 'Total Reviews',
        avgRating: 'Average Rating',
      },
    },
    footer: {
      copyright: '© 2026 SFS-SDSA Community. All rights reserved.',
    },
  },
}

function getBrowserLanguage() {
  const lang = navigator.language || navigator.userLanguage
  if (lang.startsWith('zh')) return 'zh'
  return 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('ge_language')
    return saved || getBrowserLanguage()
  })

  const t = translations[language] || translations.en

  const toggleLanguage = () => {
    const newLang = language === 'zh' ? 'en' : 'zh'
    setLanguage(newLang)
    localStorage.setItem('ge_language', newLang)
  }

  const setLang = (lang) => {
    setLanguage(lang)
    localStorage.setItem('ge_language', lang)
  }

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
