import { createApp, reactive, computed } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/base.css'
import RoomSearch from './pages/RoomSearch.vue'
import Rooms from './pages/Rooms.vue'
import Contact from './pages/Contact.vue'
import Confirmation from './pages/Confirmation.vue'
import Login from './pages/Login.vue'
import Dashboard from './pages/Dashboard.vue'

// Simple auth store
export const auth = reactive({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || '',
  get isAuthenticated() { return !!this.token; },
  login(data) {
    this.user = data.user; this.token = data.token;
    localStorage.setItem('user', JSON.stringify(this.user));
    localStorage.setItem('token', this.token);
  },
  logout() {
    this.user = null; this.token='';
    localStorage.removeItem('user'); localStorage.removeItem('token');
  }
})

const routes = [
  { path: '/', component: RoomSearch, name: 'search' },
  { path: '/rooms', component: Rooms, name: 'rooms' },
  { path: '/contact', component: Contact, name: 'contact', meta: { requiresAuth: true } },
  { path: '/confirm', component: Confirmation, name: 'confirm', meta: { requiresAuth: true } },
  { path: '/login', component: Login, name: 'login' },
  { path: '/dashboard', component: Dashboard, name: 'dashboard', meta: { requiresAuth: true } },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

createApp(App).use(router).mount('#app')
