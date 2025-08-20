import axios from 'axios'
import { auth } from './main'

const api = axios.create({
  baseURL: 'http://localhost:4000/api'
})

api.interceptors.request.use(config => {
  if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`
  return config
})

export default api
