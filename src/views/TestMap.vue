<template>
  <div style="width: 100%; height: 500px; border: 1px solid red;">
    <div id="testmap" style="width: 100%; height: 100%;"></div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

let map = null

onMounted(() => {
  const script = document.createElement('script')
  script.type = 'text/javascript'
  script.src = 'https://api.map.baidu.com/api?v=2.0&ak=hIF2riIUTMRhCzDn88i6rtkeCEUgf0HO&callback=initTestMap'
  document.body.appendChild(script)
  
  window.initTestMap = () => {
    console.log('Test map init')
    const BMap = window.BMap
    map = new BMap.Map('testmap')
    const point = new BMap.Point(116.404, 39.915)
    map.centerAndZoom(point, 12)
    map.enableScrollWheelZoom(true)
    
    const marker = new BMap.Marker(point)
    map.addOverlay(marker)
  }
})

onUnmounted(() => {
  if (map && map.destroy) {
    map.destroy()
  }
})
</script>