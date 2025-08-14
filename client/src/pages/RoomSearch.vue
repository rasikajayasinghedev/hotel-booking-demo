<template>
  <section class="card">
    <h1>Find your stay</h1>
    <p class="muted">Start by choosing your dates and group size.</p>

    <div class="row" style="margin-top:12px">
      <!-- Check-in -->
      <div style="flex:1" class="date-wrapper">
        <label>Check-in</label>
        <input
          type="date"
          class="date"
          v-model="checkIn"
          :min="today"
        />
        <span class="calendar-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24">
            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zm-7-9h5v5h-5z"/>
          </svg>
        </span>
      </div>

      <!-- Check-out -->
      <div style="flex:1" class="date-wrapper">
        <label>Check-out</label>
        <input
          type="date"
          class="date"
          v-model="checkOut"
          :min="checkIn"
        />
        <span class="calendar-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24">
            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zm-7-9h5v5h-5z"/>
          </svg>
        </span>
      </div>

      <!-- Guests -->
      <div style="flex:.6">
        <label>Guests</label>
        <select v-model="guests">
          <option v-for="n in 6" :key="n" :value="n">{{n}}</option>
        </select>
      </div>

      <!-- Search button -->
      <div style="align-self:flex-end">
        <button class="btn" @click="search">Search</button>
      </div>
    </div>

    <p class="error" v-if="error">{{error}}</p>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const today = new Date().toISOString().slice(0,10)

const checkIn = ref(today)
const checkOut = ref(new Date(Date.now() + 86400000).toISOString().slice(0,10))
const guests = ref(1)
const error = ref('')

// Automatically adjust check-out if before check-in
watch(checkIn, (newVal) => {
  if (checkOut.value < newVal) {
    const nextDay = new Date(new Date(newVal).getTime() + 86400000)
    checkOut.value = nextDay.toISOString().slice(0,10)
  }
})

function search(){
  if(!checkIn.value || !checkOut.value || checkIn.value >= checkOut.value){
    error.value = "Please pick valid dates."
    return
  }
  router.push({
    name: 'rooms',
    query: { checkIn: checkIn.value, checkOut: checkOut.value, guests: guests.value }
  })
}
</script>
