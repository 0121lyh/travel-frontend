<template>
  <div id="attractions">
    <h2>景点推荐</h2>

    <div v-if="attractions.length > 0" class="attractions-list">
      <div v-for="item in attractions" :key="item.id" class="attraction-card">
        <div class="attraction-content">
          <h3 class="attraction-name">{{ item.name }}</h3>
          <p class="attraction-city">📍 {{ item.city }}</p>
          <p v-if="item.booking_time" class="attraction-booking">🎫 门票预订时间：{{ item.booking_time }}</p>
        </div>
        <button @click="deleteAttraction(item.id)" class="delete-btn">×</button>
      </div>
    </div>
    <p v-else class="empty-text">暂无景点信息</p>

    <button @click="showModal = true" class="add-btn">+ 添加景点</button>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <h3>添加景点</h3>
        <div class="form-group">
          <label>景点名称：</label>
          <input v-model="newAttraction.name" placeholder="例如：洱海" />
        </div>
        <div class="form-group">
          <label>所在城市：</label>
          <input v-model="newAttraction.city" placeholder="例如：大理" />
        </div>
        <div class="form-group">
          <label>门票预订时间：</label>
          <input v-model="newAttraction.booking_time" placeholder="例如：2024年5月15日" />
        </div>
        <div class="modal-actions">
          <button @click="showModal = false" class="btn-cancel">取消</button>
          <button @click="addAttraction" class="btn-submit">添加</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const attractions = ref([]);
const showModal = ref(false);
const newAttraction = ref({ name: '', city: '', booking_time: '' });

async function fetchAttractions() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/attractions");
    const data = await response.json();
    attractions.value = data;
  } catch (error) {
    console.error("获取景点数据失败:", error);
  }
}

async function addAttraction() {
  if (!newAttraction.value.name.trim()) {
    alert("请输入景点名称");
    return;
  }
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/attractions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAttraction.value),
    });
    const data = await response.json();
    attractions.value.unshift(data);
    showModal.value = false;
    newAttraction.value = { name: '', city: '', booking_time: '' };
  } catch (error) {
    console.error("添加失败:", error);
  }
}

async function deleteAttraction(id) {
  if (!confirm("确定删除这个景点吗？")) return;
  try {
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/attractions/${id}`, {
      method: "DELETE",
    });
    attractions.value = attractions.value.filter(item => item.id !== id);
  } catch (error) {
    console.error("删除失败:", error);
  }
}

onMounted(() => {
  fetchAttractions();
});
</script>

<style scoped>
#attractions {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

#attractions h2 {
  font-size: 6vw;
  margin-bottom: 20px;
}

.attractions-list {
  margin-bottom: 20px;
}

.attraction-card {
  position: relative;
  padding: 16px;
  margin-bottom: 12px;
  background-color: #f5f5f5;
  border-radius: 12px;
}

.attraction-name {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #9b59b6;
}

.attraction-city {
  margin: 0 0 4px 0;
  font-size: 14px;
  color: #666;
}

.attraction-booking {
  margin: 0;
  font-size: 14px;
  color: #999;
}

.delete-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 24px;
  height: 24px;
  line-height: 20px;
  text-align: center;
  font-size: 18px;
  color: #666;
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
}

.delete-btn:hover {
  color: #fff;
  background-color: #e74c3c;
  border-color: #e74c3c;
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
}

.btn-submit:hover {
  background-color: #8e44ad;
}

@media (max-width: 480px) {
  .modal-content {
    padding: 20px;
    width: 92%;
  }
}
</style>