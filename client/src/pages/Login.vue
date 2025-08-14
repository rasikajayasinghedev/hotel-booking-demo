<template>
  <section class="card">
    <div class="row" style="justify-content:space-between; align-items:center">
      <h2>{{mode==='login' ? 'Login' : 'Register'}}</h2>
      <div>
        <span class="muted">{{mode==='login' ? "No account?" : "Have an account?"}}</span>
        <span class="link" @click="toggle">{{mode==='login' ? 'Create one' : 'Sign in'}}</span>
      </div>
    </div>
    <div class="row" style="margin-top:12px">
      <div v-if="mode==='register'" style="flex:1">
        <label>Name</label>
        <input class="input" v-model="name" placeholder="Your name"/>
      </div>
      <div style="flex:1">
        <label>Email</label>
        <input class="input" v-model="email" placeholder="you@example.com"/>
      </div>
      <div style="flex:1">
        <label>Password</label>
        <input class="input" type="password" v-model="password" placeholder="••••••••"/>
      </div>
    </div>
    <div style="margin-top:16px">
      <button class="btn" @click="submit">{{mode==='login' ? 'Login' : 'Register'}}</button>
    </div>
    <p class="success" v-if="success">{{success}}</p>
    <p class="error" v-if="error">{{error}}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import api from '../api'
import { auth } from '../main'
import { useRouter, useRoute } from 'vue-router'

const route = useRoute()
const router = useRouter()

const mode = ref('login')
const email = ref('')
const password = ref('')
const name = ref('')
const error = ref('')
const success = ref('')

function toggle(){
  mode.value = mode.value==='login' ? 'register' : 'login'
  error.value = ''
  success.value = ''
}

async function submit(){
  try{
    error.value = ''
    success.value = ''

    if(mode.value==='register'){
      if(!name.value || !email.value || !password.value) {
        error.value = 'Please fill all fields.'
        return
      }
      await api.post('/register', { name: name.value, email: email.value, password: password.value })
      // Switch to login mode after registration
      mode.value = 'login'
      success.value = 'Account created! Please log in.'
      name.value = ''
      email.value = ''
      password.value = ''
      return
    } else {
      if(!email.value || !password.value) {
        error.value = 'Please fill all fields.'
        return
      }
      const {data} = await api.post('/login', { email: email.value, password: password.value })
      auth.login(data)
      const redirect = route.query.redirect || '/dashboard'
      router.push(redirect)
    }
  } catch(e) {
    error.value = e.response?.data?.error || e.message
  }
}
</script>
