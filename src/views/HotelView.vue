<template>
  <div id="flights-hotels">
    <h2>机酒预订</h2>
    
    <div v-if="groupedItems.length > 0">
      <div v-for="group in groupedItems" :key="group.type">
        <h3 class="type-title">{{ group.type === 'flight' ? '✈️ 机票' : '🏨 酒店' }}</h3>
        <ul class="items-list">
          <li v-for="item in group.items" :key="item.id" class="item-card">
            <div class="item-content">
              <p class="item-desc">{{ item.description }}</p>
              <a v-if="item.url" :href="item.url" target="_blank" class="item-link">查看详情</a>
            </div>
            <button @click="deleteItem(item.id)" class="delete-btn">×</button>
          </li>
        </ul>
      </div>
    </div>
    <p v-else class="empty-text">暂无预订信息</p>
    
    <button @click="showModal = true" class="add-btn">+ 添加机酒</button>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <h3>添加机酒信息</h3>
        <div class="form-group">
          <label>类型：</label>
          <select v-model="newItem.item_type">
            <option value="flight">机票</option>
            <option value="hotel">酒店</option>
          </select>
        </div>
        <div class="form-group">
          <label>描述：</label>
          <textarea v-model="newItem.description" placeholder="例如：去程机票-北京到大理-2024年5月"></textarea>
        </div>
        <div class="form-group">
          <label>链接（可选）：</label>
          <input v-model="newItem.url" placeholder="预订链接" />
        </div>
        <div class="modal-actions">
          <button @click="showModal = false" class="btn-cancel">取消</button>
          <button @click="addItem" class="btn-submit">添加</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

const items = ref([]);
const showModal = ref(false);
const newItem = ref({ item_type: 'flight', description: '', url: '' });

async function fetchItems() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/flights-hotels");
    const data = await response.json();
    items.value = data;
  } catch (error) {
    console.error("获取数据失败:", error);
  }
}

async function addItem() {
  if (!newItem.value.description.trim()) {
    alert("请输入描述");
    return;
  }
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/flights-hotels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem.value),
    });
    const data = await response.json();
    items.value.unshift(data);
    showModal.value = false;
    newItem.value = { item_type: 'flight', description: '', url: '' };
  } catch (error) {
    console.error("添加失败:", error);
  }
}

async function deleteItem(id) {
  if (!confirm("确定删除吗？")) return;
  try {
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/flights-hotels/${id}`, {
      method: "DELETE",
    });
    items.value = items.value.filter(item => item.id !== id);
  } catch (error) {
    console.error("删除失败:", error);
  }
}

const groupedItems = computed(() => {
  const groups = {};
  items.value.forEach((item) => {
    if (!groups[item.item_type]) {
      groups[item.item_type] = [];
    }
    groups[item.item_type].push(item);
  });
  return Object.keys(groups).map((type) => ({
    type,
    items: groups[type],
  }));
});

onMounted(() => {
  fetchItems();
});
</script>

<style scoped>
#flights-hotels {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

#flights-hotels h2 {
  font-size: 6vw;
  margin-bottom: 20px;
}

.type-title {
  font-size: 5vw;
  color: #9b59b6;
  margin-top: 24px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid #9b59b6;
}

.items-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item-card {
  position: relative;
  padding: 14px 40px 14px 16px;
  margin-bottom: 8px;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.item-desc {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
}

.item-link {
  color: #9b59b6;
  text-decoration: none;
  font-size: 14px;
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

.form-group select,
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

.form-group select:focus,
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
  .type-title {
    font-size: 20px;
  }
  
  .item-card {
    padding: 12px 36px 12px 14px;
    font-size: 14px;
  }
  
  .modal-content {
    padding: 20px;
    width: 92%;
  }
}
</style>