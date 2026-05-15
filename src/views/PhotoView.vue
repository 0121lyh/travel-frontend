<template>
  <div id="photos">
    <h2>拍照篇</h2>
    <div class="dahai">
      <img v-for="url in photosdahai" :key="url" :src="url" />
    </div>
    <p>
      来源：小红书
      <a href="http://xhslink.com/o/4tR9fv6L82X" target="_blank">存一些去洱海旅游的照片🌊 8月旅游避暑好去处！</a>
    </p>
    <div class="hua">
      <img v-for="url in photoshua" :key="url" :src="url" />
    </div>
    <p>
      来源：小红书
      <a href="http://xhslink.com/o/8RbMLXAEzjn" target="_blank">五一丽江三个古城拍照姿势合集</a>
    </p>

    <h2>P图篇</h2>
    <input
      v-model="search"
      placeholder="输入后查看P图技巧"
      id="chazhao"
    />
    <ul class="search-results">
      <li v-for="tip in filteredTips" :key="tip.id" class="tip-item">
        <button @click="deleteTip(tip.id)" class="delete-btn">×</button>
        <strong>{{ tip.spot }}</strong
        >: {{ tip.content }}
      </li>
    </ul>
    <p v-if="filteredTips.length === 0">暂无技巧数据</p>
    
    <button @click="showModal = true" class="add-btn">+ 添加技巧</button>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <h3>添加P图技巧</h3>
        <div class="form-group">
          <label>搜索关键词：</label>
          <input v-model="newTip.spot" placeholder="例如：高光" />
        </div>
        <div class="form-group">
          <label>技巧内容：</label>
          <textarea v-model="newTip.content" placeholder="例如：妆容笔-肤色笔-手动化-透明度"></textarea>
        </div>
        <div class="modal-actions">
          <button @click="showModal = false" class="btn-cancel">取消</button>
          <button @click="addTip" class="btn-submit">添加</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

const photosdahai = ref([
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
  "/images/photo4.jpg",
  "/images/photo5.jpg",
  "/images/photo6.jpg",
]);
const photoshua = ref([
  "/images/photo7.jpg",
  "/images/photo8.jpg",
  "/images/photo9.jpg",
  "/images/photo10.jpg",
]);

const phtips = ref([]);
const search = ref("");
const showModal = ref(false);
const newTip = ref({ spot: "", content: "" });

async function fetchTips() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/phtips");
    const data = await response.json();
    phtips.value = data;
  } catch (error) {
    console.error("获取P图技巧失败:", error);
  }
}

async function addTip() {
  if (!newTip.value.spot.trim()) {
    alert("请输入搜索关键词");
    return;
  }
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/phtips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTip.value),
    });
    const data = await response.json();
    phtips.value.unshift(data);
    showModal.value = false;
    newTip.value = { spot: "", content: "" };
  } catch (error) {
    console.error("添加失败:", error);
  }
}

async function deleteTip(id) {
  if (!confirm("确定删除这条技巧吗？")) return;
  try {
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/phtips/${id}`, {
      method: "DELETE",
    });
    phtips.value = phtips.value.filter(tip => tip.id !== id);
  } catch (error) {
    console.error("删除失败:", error);
  }
}

const filteredTips = computed(() => {
  if (!search.value) return phtips.value;
  return phtips.value.filter(
    (tip) =>
      tip.spot.toLowerCase().includes(search.value.toLowerCase()) ||
      tip.content.toLowerCase().includes(search.value.toLowerCase())
  );
});

onMounted(() => {
  fetchTips();
});
</script>

<style scoped>
#photos h2 {
  font-size: 6vw;
}

#photos p {
  font-size: 4vw;
}

#chazhao {
  height: 4vh;
  width: 50vw;
  font-size: 3.5vw;
}

.search-results {
  list-style: none;
  padding: 0;
  margin-top: 20px;
}

.search-results li {
  position: relative;
  padding: 15px 40px 15px 15px;
  margin: 10px 0;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 16px;
}

.search-results li strong {
  color: #d1b3e6ff;
}

.delete-btn {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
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

.dahai {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dahai img {
  width: calc(50% - 5px);
  object-fit: cover;
}

.hua {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hua img {
  width: 100%;
  object-fit: cover;
}

.add-btn {
  display: block;
  margin-top: 20px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background-color: #9b59b6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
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

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  box-sizing: border-box;
  outline: none;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #9b59b6;
}

.form-group textarea {
  min-height: 80px;
  resize: vertical;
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
  .add-btn {
    width: 100%;
    padding: 14px;
    font-size: 16px;
  }

  .modal-content {
    padding: 20px;
    width: 92%;
  }
}
</style>