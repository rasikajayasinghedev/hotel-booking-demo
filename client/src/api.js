import axios from 'axios'
import { auth } from './main'

const api = axios.create({
  baseURL: 'https://hotel-demo-server.vercel.app/api'
})

api.interceptors.request.use(config => {
  if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`
  return config
})

export default api
