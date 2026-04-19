// IndexedDB 文件存储工具 - 支持大文件存储（200MB+）

const DB_NAME = 'SFSExtensionDB'
const DB_VERSION = 1
const STORE_NAME = 'files'

let db = null

// 初始化数据库
function initDB() {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db)
      return
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => {
      reject(new Error('无法打开 IndexedDB'))
    }

    request.onsuccess = (event) => {
      db = event.target.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = event.target.result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
  })
}

// 保存文件到 IndexedDB
export async function saveFile(id, fileData, fileName, fileSize) {
  const database = await initDB()
  
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    
    const data = {
      id,
      fileData,      // base64 数据
      fileName,      // 原始文件名
      fileSize,      // 文件大小
      uploadedAt: new Date().toISOString()
    }
    
    const request = store.put(data)
    
    request.onsuccess = () => resolve(true)
    request.onerror = () => reject(new Error('保存文件失败'))
  })
}

// 从 IndexedDB 读取文件
export async function getFile(id) {
  const database = await initDB()
  
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.get(id)
    
    request.onsuccess = (event) => {
      resolve(event.target.result || null)
    }
    request.onerror = () => reject(new Error('读取文件失败'))
  })
}

// 删除文件
export async function deleteFile(id) {
  const database = await initDB()
  
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.delete(id)
    
    request.onsuccess = () => resolve(true)
    request.onerror = () => reject(new Error('删除文件失败'))
  })
}

// 检查 IndexedDB 是否可用
export function isIndexedDBAvailable() {
  return 'indexedDB' in window
}

// 获取存储使用情况
export async function getStorageEstimate() {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    const estimate = await navigator.storage.estimate()
    return {
      usage: estimate.usage,
      quota: estimate.quota,
      usagePercent: ((estimate.usage / estimate.quota) * 100).toFixed(2)
    }
  }
  return null
}
