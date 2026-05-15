<template>
  <div id="foods">
    <h2>美食推荐</h2>
    
    <div v-if="groupedFoods.length > 0">
      <div v-for="group in groupedFoods" :key="group.city">
        <h3 class="city-title">{{ group.city }}</h3>
        <ul class="food-list">
          <li v-for="food in group.items" :key="food.id">
            <span class="food-name">{{ food.name }}</span>
            <a v-if="food.map_url" :href="food.map_url" target="_blank" class="map-link">📍</a>
          </li>
        </ul>
      </div>
    </div>
    <p v-else class="empty-text">暂无美食数据</p>
    
    <button @click="showModal = true" class="add-btn">+ 添加美食</button>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <h3>添加美食</h3>
        <div class="form-group">
          <label>城市：</label>
          <input v-model="newFood.city" placeholder="例如：大理" />
        </div>
        <div class="form-group">
          <label>店名：</label>
          <input v-model="newFood.name" placeholder="例如：喜洲粑粑" />
        </div>
        <div class="form-group">
          <label>百度地图位置（可选）：</label>
          <input v-model="newFood.map_url" placeholder="https://map.baidu.com/search/..." />
        </div>
        <div class="modal-actions">
          <button @click="showModal = false" class="btn-cancel">取消</button>
          <button @click="addFood" class="btn-submit">添加</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

const foods = ref([]);
const showModal = ref(false);
const newFood = ref({ city: "", name: "", map_url: "" });

async function fetchFoods() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/foods");
    const data = await response.json();
    foods.value = data;
  } catch (error) {
    console.error("获取美食数据失败:", error);
  }
}

async function addFood() {
  if (!newFood.value.city.trim()) {
    alert("请输入城市");
    return;
  }
  if (!newFood.value.name.trim()) {
    alert("请输入店名");
    return;
  }
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFood.value),
    });
    const data = await response.json();
    foods.value.push(data);
    showModal.value = false;
    newFood.value = { city: "", name: "", map_url: "" };
  } catch (error) {
    console.error("添加失败:", error);
  }
}

const groupedFoods = computed(() => {
  const groups = {};
  foods.value.forEach((food) => {
    if (!groups[food.city]) {
      groups[food.city] = [];
    }
    groups[food.city].push(food);
  });
  return Object.keys(groups).map((city) => ({
    city,
    items: groups[city],
  }));
});

onMounted(() => {
  fetchFoods();
});
</script>

<style scoped>
#foods {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

#foods h2 {
  font-size: 6vw;
  margin-bottom: 20px;
}

.city-title {
  font-size: 5vw;
  color: #9b59b6;
  margin-top: 24px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid #9b59b6;
}

.food-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.food-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  margin-bottom: 8px;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 16px;
}

.food-name {
  flex: 1;
}

.map-link {
  margin-left: 12px;
  font-size: 20px;
  text-decoration: none;
}

.empty-text {
  text-align: center;
  color: #999;
  padding: 40px 0;
}

.add-btn {
  display: block;
  margin-top: 24px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background-color: #9b59b6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  width: 100%;
}

.add-btn:hover {
  background-color: #8e44ad;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-content h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 18px;
  color: #333;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 10px 12px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  box-sizing: border-box;
  outline: none;
}

.form-group input:focus {
  border-color: #9b59b6;
}

.modal-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
  justify-content: flex-end;
}

.btn-cancel {
  padding: 10px 20px;
  font-size: 16px;
  color: #666;
  background-color: #f0f0f0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-cancel:hover {
  background-color: #e0e0e0;
}

.btn-submit {
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background-color: #9b59b6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-submit:hover {
  background-color: #8e44ad;
}

@media (max-width: 480px) {
  .city-title {
    font-size: 20px;
  }
  
  .food-list li {
    padding: 12px 14px;
    font-size: 14px;
  }
  
  .modal-content {
    padding: 20px;
    width: 92%;
  }
}
</style>