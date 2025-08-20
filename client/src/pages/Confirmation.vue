<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()

const id = route.query.id
const checkIn = route.query.checkIn
const checkOut = route.query.checkOut
const roomName = route.query.roomName
const roomImage = route.query.roomImage
const roomPrice = parseFloat(route.query.roomPrice || 0)
const tax = (roomPrice * 0.09).toFixed(2)
const total = (roomPrice + parseFloat(tax)).toFixed(2)

const fullName = route.query.fullName
const email = route.query.email
const phone = route.query.phone
const specialRequests = route.query.specialRequests
</script>

<template>
  <section class="booking-container">
    <div class="steps-bar">
      <div class="step completed">1. SEARCH</div>
      <div class="step completed">2. SELECT ROOM</div>
      <div class="step completed">3. CONTACT INFORMATION</div>
      <div class="step current">4. CONFIRMATION</div>
    </div>

    <div class="content">
      <div class="left card">
        <h2>Booking Confirmed 🎉</h2>
        <p>Your confirmation ID is <b>#{{id}}</b>.</p>

        <h3>Guest Details</h3>
        <p><b>Name:</b> {{fullName}}</p>
        <p><b>Email:</b> {{email}}</p>
        <p><b>Phone:</b> {{phone}}</p>
        <p v-if="specialRequests"><b>Special Requests:</b> {{specialRequests}}</p>
      </div>

      <div class="right">
        <div class="summary-card">
          <img :src="roomImage" alt="" class="summary-image" />
          <p class="summary-title">{{roomName}}</p>
          <p>{{checkIn}} → {{checkOut}}</p>
          <hr>
          <p>Room: ${{roomPrice.toFixed(2)}}</p>
          <p>Tax (9%): ${{tax}}</p>
          <hr>
          <p><strong>Total: ${{total}}</strong></p>
        </div>
      </div>
    </div>
  </section>
</template>
