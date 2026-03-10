/**
 * 图片上传和存储工具
 * 
 * 由于是静态网站，图片通过 Base64 编码存储在 localStorage 中
 * 注意：localStorage 有 5-10MB 的容量限制，适合存储少量小图片
 * 
 * 对于生产环境，建议使用专门的图床服务（如 ImgBB、Cloudinary 等）
 */

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB per image
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * 压缩并转换图片为 Base64
 */
export function compressImage(file, maxWidth = 1920, maxHeight = 1080) {
  return new Promise((resolve, reject) => {
   if (!ALLOWED_TYPES.includes(file.type)) {
     reject(new Error('不支持的图片格式，请使用 JPG、PNG 或 WebP'))
     return
    }

   if (file.size > MAX_FILE_SIZE) {
     reject(new Error('图片大小超过 2MB 限制'))
     return
    }

   const reader = new FileReader()
   reader.onload = (e) => {
     const img = new Image()
      img.onload = () => {
       const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        // Calculate new dimensions while maintaining aspect ratio
       if (width > maxWidth || height > maxHeight) {
         const ratio = Math.min(maxWidth/ width, maxHeight / height)
          width = Math.floor(width * ratio)
          height = Math.floor(height * ratio)
        }

        canvas.width = width
        canvas.height = height

       const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        // Compress to JPEG with 0.8 quality
       const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8)
       resolve(compressedDataUrl)
      }
      img.onerror = () => reject(new Error('图片加载失败'))
      img.src = e.target.result
    }
   reader.onerror = () => reject(new Error('文件读取失败'))
   reader.readAsDataURL(file)
  })
}

/**
 * 保存扩展包图片到 localStorage
 */
export async function savePackImages(packId, thumbnail, images) {
  try {
   const imageData = {
      packId,
     thumbnail: thumbnail ? await compressImage(thumbnail.file) : null,
      images: await Promise.all(
        images.map(async (img) => ({
          name: img.name,
          data: img.preview ? await compressImage(img.file) : null
        }))
      ),
      savedAt: new Date().toISOString()
    }

    localStorage.setItem(`sfs_images_${packId}`, JSON.stringify(imageData))
   return imageData
  } catch (error) {
   console.error('保存图片失败:', error)
   throw error
  }
}

/**
 * 获取扩展包图片
 */
export function getPackImages(packId) {
  try {
   const data = localStorage.getItem(`sfs_images_${packId}`)
   return data ? JSON.parse(data) : null
  } catch {
   return null
  }
}

/**
 * 删除扩展包图片
 */
export function deletePackImages(packId) {
  localStorage.removeItem(`sfs_images_${packId}`)
}

/**
 * 检查存储空间是否足够
 */
export function checkStorageSpace() {
  try {
    let total = 0
    for (let key in localStorage) {
     if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length
      }
    }
   const usedMB = (total* 2 / 1024 / 1024).toFixed(2) // UTF-16 chars are 2 bytes
   const limitMB = 5
   return {
      used: usedMB,
      limit: limitMB,
      available: (limitMB - parseFloat(usedMB)).toFixed(2),
      percentage: ((parseFloat(usedMB) / limitMB) * 100).toFixed(1)
    }
  } catch {
   return { used: '未知', limit: 5, available: '未知', percentage: '未知' }
  }
}
