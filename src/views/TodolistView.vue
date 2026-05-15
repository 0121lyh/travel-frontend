<template>
  <div class="container">
    <div class="input-container">
      <input v-model="newTodo" @keyup.enter="addTodo" placeholder="输入新事项..." />
      <button @click="addTodo">添加</button>
    </div>
    <table id="todo-table">
      <thead>
        <tr>
          <th>物品</th>
          <th>A</th>
          <th>B</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in todoItems" :key="item.id">
          <td>{{ item.name }}</td>
          <td @click="finish(item.id, 'liu')" class="finish-cell">
            {{ item.liu_status ? '✅' : '❎' }}
          </td>
          <td @click="finish(item.id, 'wu')" class="finish-cell">
            {{ item.wu_status ? '✅' : '❎' }}
          </td>
          <td><span @click="deleteTodo(item.id)" class="delete-btn">删除</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const todoItems = ref([]);
const newTodo = ref("");

async function fetchTodos() {
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/todos");
    const data = await response.json();
    todoItems.value = data;
  } catch (error) {
    console.error("获取数据失败:", error);
  }
}

async function addTodo() {
  if (!newTodo.value.trim()) return;
  try {
    const response = await fetch("https://travel-frontend-production-9d8c.up.railway.app/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTodo.value }),
    });
    const data = await response.json();
    todoItems.value.unshift({ ...data, liu_status: 0, wu_status: 0 });
    newTodo.value = "";
  } catch (error) {
    console.error("添加失败:", error);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/todos/${id}`, {
      method: "DELETE",
    });
    todoItems.value = todoItems.value.filter((item) => item.id !== id);
  } catch (error) {
    console.error("删除失败:", error);
  }
}

async function finish(id, type) {
  const item = todoItems.value.find((item) => item.id === id);
  if (!item) return;
  
  if (type === 'liu') {
    item.liu_status = item.liu_status ? 0 : 1;
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liu_status: item.liu_status }),
    });
  } else {
    item.wu_status = item.wu_status ? 0 : 1;
    await fetch(`https://travel-frontend-production-9d8c.up.railway.app/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wu_status: item.wu_status }),
    });
  }
}

onMounted(() => {
  fetchTodos();
});
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.input-container {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.input-container input {
  flex: 1;
  padding: 14px 16px;
  font-size: 18px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.input-container input:focus {
  border-color: #9b59b6;
}

.input-container input::placeholder {
  color: #999;
}

.input-container button {
  padding: 14px 24px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  background-color: #9b59b6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  min-width: 80px;
}

.input-container button:hover {
  background-color: #8e44ad;
}

.input-container button:active {
  background-color: #8040a0;
}

#todo-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

#todo-table thead {
  background-color: #9b59b6;
  color: #ffffff;
}

#todo-table th {
  padding: 16px 12px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
}

#todo-table td {
  padding: 14px 12px;
  font-size: 16px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

#todo-table tr:last-child td {
  border-bottom: none;
}

#todo-table tr:hover {
  background-color: #f9f9f9;
}

#todo-table tr:active {
  background-color: #f0f0f0;
}

.finish-cell {
  font-size: 24px;
  cursor: pointer;
  user-select: none;
  transition: transform 0.1s;
}

.finish-cell:active {
  transform: scale(0.95);
}

.delete-btn {
  cursor: pointer;
  color: #e74c3c;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 6px;
  transition: background-color 0.2s;
  display: inline-block;
}

.delete-btn:hover {
  background-color: #ffebee;
}

.delete-btn:active {
  background-color: #ffcdd2;
}

@media (max-width: 480px) {
  .container {
    padding: 12px;
  }

  .input-container {
    flex-direction: column;
    gap: 10px;
  }

  .input-container input {
    font-size: 16px;
    padding: 12px 14px;
  }

  .input-container button {
    width: 100%;
    padding: 12px;
    font-size: 16px;
  }

  #todo-table th,
  #todo-table td {
    padding: 12px 8px;
    font-size: 14px;
  }

  .finish-cell {
    font-size: 20px;
  }
}
</style>