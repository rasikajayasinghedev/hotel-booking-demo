<template>
  <div>
    <header class="masthead">
      <div class="brand" @click="$router.push({name:'search'})">Hotel Booking</div>
      <nav class="nav">
        <router-link to="/">Room Search</router-link>
        <router-link to="/dashboard" v-if="isAuthenticated">Dashboard</router-link>
        <router-link to="/login" v-if="!isAuthenticated">Login / Register</router-link>
        <button v-else class="btn" @click="logout">Logout</button>
      </nav>
    </header>
    <!-- Banner -->
    <div class="banner"></div>
    
    <main class="container">
      <router-view />
    </main>
    <footer class="footer">© {{year}} Hotel Booking • Demo project</footer>
  </div>
</template>

<script setup>
import { auth } from './main'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const year = new Date().getFullYear()

// Make this computed so it reacts when auth.token changes
const isAuthenticated = computed(() => auth.isAuthenticated)

const logout = () => {
  auth.logout()
  router.push({ name: 'login' })
}
</script>
