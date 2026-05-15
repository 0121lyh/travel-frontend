<template>
  <div class="map-container">
    <iframe 
      :src="mapUrl" 
      class="map-iframe"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const latitude = ref(39.915)
const longitude = ref(116.404)

const mapUrl = computed(() => {
  return `https://api.map.baidu.com/marker?location=${latitude.value},${longitude.value}&title=当前位置&content=您的位置&output=html&src=travel-project`
})

onMounted(() => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        latitude.value = position.coords.latitude
        longitude.value = position.coords.longitude
      },
      (err) => {
        console.log('定位失败，使用默认位置:', err)
      }
    )
  }
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 500px;
}

.map-iframe {
  width: 100%;
  height: 100%;
  min-height: 500px;
  border: none;
}
</style>