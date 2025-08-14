<template>
  <section class="booking-container">
    <!-- Steps Bar -->
    <div class="steps-bar">
      <div :class="['step', 'completed']">1. SEARCH</div>
      <div :class="['step', 'current']">2. SELECT ROOM</div>
      <div :class="['step', 'muted']">3. CONTACT INFORMATION</div>
      <div :class="['step', 'muted']">4.CONFIRMATION</div>
    </div>

    <div class="content">
      <!-- Left Column -->
      <div class="left">
        <h2>Available Rooms</h2>
        <p class="tag">{{qs.checkIn}} → {{qs.checkOut}} • {{qs.guests}} guest(s)</p>

        <div style="margin-top:16px">
          <article
            class="room-row"
            v-for="room in rooms"
            :key="room.id"
          >
            <img :src="room.image" alt="" class="room-image" />
            <div class="room-info">
              <h3>{{room.name}}</h3>
              <p>{{room.description}}</p>
            </div>
            <div class="room-price">
              <div>
                <span class="price">${{room.pricePerNight}}</span>
                <span class="muted">/night</span>
              </div>
              <button class="btn" @click="goContact(room)">Book Room</button>
            </div>
          </article>

          <p v-if="rooms.length===0" class="muted">No rooms available for your selection.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import { auth } from '../main'

const route = useRoute()
const router = useRouter()
const rooms = ref([])
const qs = computed(() => ({ checkIn: route.query.checkIn, checkOut: route.query.checkOut, guests: route.query.guests }))

async function fetchRooms(){
  const {data} = await api.get('/rooms/search', { params: qs.value })
  rooms.value = data.rooms
}
onMounted(fetchRooms)

function goContact(room){
    const queryData = {
    ...qs.value,
    roomId: room.id,
    roomName: room.name,
    roomImage: room.image,
    roomPrice: room.pricePerNight
  }
  console.log(queryData)
  if(!auth.isAuthenticated){
    router.push({ 
      name:'login', 
      query: { redirect: router.resolve({name:'contact', query: queryData}).href } 
    })
  } else {
    router.push({ name:'contact', query: queryData })
  }
}


</script>