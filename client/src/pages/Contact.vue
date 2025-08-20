<template>
  <section class="booking-container">
    <!-- Steps Bar -->
     <div class="steps-bar">
      <div class="step completed">1. SEARCH</div>
      <div class="step completed">2. SELECT ROOM</div>
      <div class="step current">3. CONTACT INFORMATION</div>
      <div class="step muted">4. CONFIRMATION</div>
    </div>

    <div class="content">
      <!-- Left Column -->
      <div class="left card">
        <h2>Guest Details</h2>
        <p class="tag" style="margin-top:6px">Room #{{qs.roomId}} • {{qs.checkIn}} → {{qs.checkOut}}</p>

        <div class="row" style="margin-top:12px">
          <div style="flex:1">
            <label>Full Name</label>
            <input class="input" v-model="fullName" placeholder="e.g. Jane Doe"/>
          </div>
          <div style="flex:1">
            <label>Email</label>
            <input class="input" v-model="email" placeholder="you@example.com"/>
          </div>
          <div style="flex:1">
            <label>Phone</label>
            <input class="input" v-model="phone" placeholder="+1 555 0123"/>
          </div>
        </div>

        <div style="margin-top:12px">
          <label>Special Requests</label>
          <textarea class="input" v-model="specialRequests" rows="4" placeholder="Optional"></textarea>
        </div>

        <div style="margin-top:16px">
          <button class="btn" @click="confirm">Confirm Booking</button>
        </div>

        <p class="error" v-if="error">{{error}}</p>
      </div>

      <!-- Right Column -->
      <div class="right">
        <div class="summary-card">
          <p>{{qs.checkIn}} → {{qs.checkOut}}</p>
          <p class="summary-title">{{qs.roomName}}</p>
          <img :src="qs.roomImage" alt="" class="summary-image" />
          
          <hr>
          <p>Room: ${{qs.roomPrice.toFixed(2)}}</p>
          <p>Tax (9%): ${{tax}}</p>
          <hr>
          <p><strong>Total: ${{total}}</strong></p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '../api'

const route = useRoute()
const router = useRouter()

// Keep roomId as string, not number
const qs = computed(() => ({ 
  roomId: route.query.roomId, 
  checkIn: route.query.checkIn, 
  checkOut: route.query.checkOut,
  roomName: route.query.roomName,
  roomImage: route.query.roomImage,
  roomPrice: parseFloat(route.query.roomPrice || 0)
}))

const fullName = ref('')
const email = ref('')
const phone = ref('')
const specialRequests = ref('')
const error = ref('')

const tax = computed(() => (qs.value.roomPrice * 0.09).toFixed(2))
const total = computed(() => (qs.value.roomPrice + parseFloat(tax.value)).toFixed(2))

async function confirm() {
  if (!fullName.value || !email.value || !phone.value) {
    error.value = "Please fill all required fields."
    return
  }

  const payload = { 
    roomId: qs.value.roomId,
    checkIn: qs.value.checkIn, 
    checkOut: qs.value.checkOut,
    fullName: fullName.value, 
    email: email.value, 
    phone: phone.value, 
    specialRequests: specialRequests.value 
  }

  try {
    const { data } = await api.post('/bookings', payload)
    router.push({ 
  name: 'confirm', 
  query: { 
    id: data.booking._id,
    checkIn: qs.value.checkIn,
    checkOut: qs.value.checkOut,
    roomName: qs.value.roomName,
    roomImage: qs.value.roomImage,
    roomPrice: qs.value.roomPrice,
    fullName: fullName.value,
    email: email.value,
    phone: phone.value,
    specialRequests: specialRequests.value
  } 
})
  } catch (err) {
    error.value = err.response?.data?.error || "Booking failed"
  }
}
</script>
