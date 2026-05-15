<template>
  <div id="app">
    <!-- 左侧固定菜单 -->
    <div class="menu" :class="{ collapsed: !shousuozhuangtai }">
      <button class="toggle-btn" @click="shousuozhuangtai = !shousuozhuangtai">
        {{ shousuozhuangtai ? "✕" : "☰" }}
      </button>
      <h2 v-show="shousuozhuangtai">旅行攻略</h2>
      <p @click="selectMenu('map')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>🗺️</span>
        <span v-show="shousuozhuangtai">{{ map }}</span>
      </p>
      <p @click="selectMenu('traffic')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>🎫</span>
        <span v-show="shousuozhuangtai">{{ traffic }}</span>
      </p>
      <p @click="selectMenu('guide')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>📝</span>
        <span v-show="shousuozhuangtai">{{ guide }}</span>
      </p>
      <p @click="selectMenu('food')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>🍜</span>
        <span v-show="shousuozhuangtai">{{ food }}</span>
      </p>
      <p @click="selectMenu('hotel')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>🏨</span>
        <span v-show="shousuozhuangtai">{{ hotel }}</span>
      </p>
      <p @click="selectMenu('photo')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>📷</span>
        <span v-show="shousuozhuangtai">{{ photo }}</span>
      </p>
      <p @click="selectMenu('todolist')" :class="{ 'icon-only': !shousuozhuangtai }">
        <span>📋</span>
        <span v-show="shousuozhuangtai">{{ todolist }}</span>
      </p>
    </div>

    <!-- 右侧内容区域 -->
    <div class="content">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const map = ref("地图");
const traffic = ref("景点");
const guide = ref("攻略链接");
const food = ref("美食");
const hotel = ref("机酒");
const photo = ref("照片");
const todolist = ref("清单");

const shousuozhuangtai = ref(true);

function selectMenu(menu) {
  router.push(`/${menu}`);
}
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  background-color: #d1b3e6ff;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  display: flex;
  flex-direction: row;
  width: 100%;
  min-height: 100vh;
  background-color: #d1b3e6ff;
}

.menu {
  width: 18vw;
  min-width: 150px;
  max-width: 180px;
  min-height: 100vh;
  background-color: #eacdfeff;
  padding: 10px;
  position: sticky;
  top: 0;
  transition: width 0.3s ease;
  display: flex;
  flex-direction: column;
}

.menu.collapsed {
  width: 50px;
  min-width: 50px;
  max-width: 50px;
}

.menu h2 {
  font-size: 24px;
  text-align: center;
  margin-top: 10px;
  color: #5c406e;
}

.toggle-btn {
  background-color: #d1b3e6ff;
  border: none;
  padding: 5px 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 5px;
  align-self: flex-end;
}

.toggle-btn:hover {
  background-color: #c59ee6;
}

.menu p {
  font-size: 18px;
  cursor: pointer;
  padding: 12px 15px;
  margin: 8px 0;
  border-radius: 8px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.menu p:hover {
  background-color: #d1b3e6;
}

.menu p span:first-child {
  font-size: 20px;
}

.menu p.icon-only {
  justify-content: center;
}

.content {
  flex: 1;
  padding: 20px;
  min-height: 100vh;
}
</style>