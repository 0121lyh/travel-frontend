<template>
  <div id="guides">
    <h2>旅行攻略</h2>
    
    <div v-if="guides.length > 0" class="guides-list">
      <div v-for="guide in guides" :key="guide.id" class="guide-item">
        <div v-if="guide.content_type === 'image'" class="guide-image">
          <img :src="guide.content" alt="攻略图片" />
        </div>
        <div v-else-if="guide.content_type === 'link'" class="guide-link">
          <a :href="guide.content" target="_blank">🔗 {{ guide.content }}</a>
        </div>
        <div v-else class="guide-text">
          <p>{{ guide.content }}</p>
        </div>
        <button @click="deleteGuide(guide.id)" class="delete-btn">删除</button>
      </div>
    </div>
    <p v-else class="empty-text">暂无攻略内容</p>
    
    <button @click="showModal = true" class="add-btn">+ 添加攻略</button>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <h3>添加攻略内容</h3>
        <p class="modal-hint">最多添加9项内容，至少添加1项</p>
        
        <div class="items-container">
          <div v-for="(item, index) in newItems" :key="index" class="item-row">
            <select v-model="item.content_type" class="type-select">
              <option value="image">图片</option>
              <option value="link">链接</option>
              <option value="text">文字</option>
            </select>
            <input 
              v-model="item.content" 
              :placeholder="getPlaceholder(item.content_type)"
              class="content-input"
            />
            <button v-if="newItems.length > 1" @click="removeItem(index)" class="remove-item-btn">-</button>
          </div>
        </div>
        
        <button 
          v-if="newItems.length < 9" 
          @click="addNewItem" 
          class="add-item-btn"
        >+ 添加一项</button>
        
        <div class="modal-actions">
          <button @click="showModal = false" class="btn-cancel">取消</button>
          <button @click="saveGuide" class="btn-submit">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const guides = ref([]);
const showModal = ref(false);
const newItems = ref([{ content_type: 'text', content: '' }]);

function getPlaceholder(type) {
  switch(type) {
    case 'image': return '图片URL地址';
    case 'link': return '链接地址';
    case 'text': return '文字内容';
    default: return '请输入内容';
  }
}

async function fetchGuides() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/guides");
    const data = await response.json();
    guides.value = data;
  } catch (error) {
    console.error("获取攻略数据失败:", error);
  }
}

function addNewItem() {
  if (newItems.value.length < 9) {
    newItems.value.push({ content_type: 'text', content: '' });
  }
}

function removeItem(index) {
  if (newItems.value.length > 1) {
    newItems.value.splice(index, 1);
  }
}

async function saveGuide() {
  const validItems = newItems.value.filter(item => item.content.trim());
  
  if (validItems.length === 0) {
    alert("至少添加一项内容");
    return;
  }
  
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/guides", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: validItems })
    });
    const data = await response.json();
    guides.value.unshift(...data);
    showModal.value = false;
    newItems.value = [{ content_type: 'text', content: '' }];
  } catch (error) {
    console.error("保存失败:", error);
  }
}

async function deleteGuide(id) {
  if (!confirm("确定删除这条攻略吗？")) return;
  
  try {
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/guides/${id}`, {
      method: "DELETE"
    });
    guides.value = guides.value.filter(g => g.id !== id);
  } catch (error) {
    console.error("删除失败:", error);
  }
}

onMounted(() => {
  fetchGuides();
});
</script>

<style scoped>
#guides {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

#guides h2 {
  font-size: 6vw;
  margin-bottom: 20px;
}

.guides-list {
  margin-bottom: 20px;
}

.guide-item {
  position: relative;
  margin-bottom: 16px;
  padding: 16px;
  background-color: #f5f5f5;
  border-radius: 12px;
}

.guide-image img {
  width: 100%;
  border-radius: 8px;
  max-height: 300px;
  object-fit: cover;
}

.guide-link a {
  color: #9b59b6;
  text-decoration: none;
  font-size: 16px;
  word-break: break-all;
}

.guide-text p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
}

.delete-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px 12px;
  font-size: 12px;
  color: #fff;
  background-color: #e74c3c;
  border: none;
  border-radius: 4px;
  cursor: pointer;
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
  overflow-y: auto;
}

.modal-content {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  width: 90%;
  max-width: 450px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-content h3 {
  margin-top: 0;
  margin-bottom: 8px;
  font-size: 18px;
  color: #333;
}

.modal-hint {
  margin-bottom: 16px;
  font-size: 14px;
  color: #666;
}

.items-container {
  margin-bottom: 16px;
}

.item-row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
  align-items: center;
}

.type-select {
  padding: 10px;
  font-size: 14px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fff;
  min-width: 80px;
}

.content-input {
  flex: 1;
  padding: 10px 12px;
  font-size: 14px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
}

.content-input:focus {
  border-color: #9b59b6;
}

.remove-item-btn, .add-item-btn {
  padding: 10px 14px;
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  background-color: #9b59b6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.remove-item-btn {
  background-color: #e74c3c;
  padding: 8px 12px;
}

.add-item-btn {
  margin-bottom: 16px;
  width: 100%;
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
  .item-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .type-select {
    min-width: 100%;
  }
  
  .remove-item-btn {
    align-self: flex-end;
  }
}
</style>