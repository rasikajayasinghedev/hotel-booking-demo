<template>
  <section class="card">
    <h2>My Bookings</h2>
    <div v-if="loading" class="muted" style="margin-top:8px">Loading...</div>
    <div v-else>
      <h3 style="margin-top:14px">Upcoming</h3>
      <table class="table" v-if="upcoming.length">
        <thead><tr><th>ID</th><th>Room</th><th>Dates</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr v-for="b in upcoming" :key="b.id">
            <td>#{{b.id}}</td>
            <td>{{b.roomName}}</td>
            <td>{{b.checkIn}} → {{b.checkOut}}</td>
            <td><span class="badge ok" v-if="b.status==='confirmed'">confirmed</span><span class="badge cancel" v-else>{{b.status}}</span></td>
            <td>
              <button class="btn" v-if="b.status==='confirmed'" @click="cancel(b.id)">Cancel</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="muted">No upcoming bookings.</p>

      <h3 style="margin-top:18px">Past</h3>
      <table class="table" v-if="past.length">
        <thead><tr><th>ID</th><th>Room</th><th>Dates</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="b in past" :key="b.id">
            <td>#{{b.id}}</td>
            <td>{{b.roomName}}</td>
            <td>{{b.checkIn}} → {{b.checkOut}}</td>
            <td><span class="badge ok" v-if="b.status==='confirmed'">confirmed</span><span class="badge cancel" v-else>{{b.status}}</span></td>
          </tr>
        </tbody>
      </table>
      <p v-else class="muted">No past bookings.</p>
    </div>
    <p class="error" v-if="error">{{error}}</p>
    <p class="success" v-if="success">{{success}}</p>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'

const loading = ref(true)
const bookings = ref([])
const error = ref('')
const success = ref('')

const today = new Date().toISOString().slice(0,10)

const upcoming = computed(()=> bookings.value.filter(b => b.checkIn > today))
const past = computed(()=> bookings.value.filter(b => b.checkIn <= today))

async function load(){
  loading.value = true; error.value=''
  try{
    const {data} = await api.get('/bookings')
    bookings.value = data.bookings
  }catch(e){
    error.value = e.response?.data?.error || e.message
  }finally{
    loading.value = false
  }
}

async function cancel(id){
  try{
    await api.patch(`/bookings/${id}/cancel`)
    success.value = `Booking #${id} cancelled.`
    await load()
  }catch(e){
    error.value = e.response?.data?.error || e.message
  }
}

onMounted(load)
</script>
