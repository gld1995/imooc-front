import axios from 'axios'

console.log('import.meta.env.VITE_BASE_API', import.meta.env.VITE_BASE_API)

const service = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
  timeout: 5000
})

service.interceptors.request.use((config) => {
  config.headers.icode = 'helloqianduanxunlianying'
  return config // 必须返回配置
})

service.interceptors.response.use((response) => {
  const { success, message, data } = response.data
  console.log('data', response, data)
  if (success) {
    return data
  } else {
    return Promise.reject(new Error(message))
  }
})

export default service
