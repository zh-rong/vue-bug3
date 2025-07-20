<script setup>
import {emitter} from "../eventBus.js";
import {ref} from "vue";
import {useBugStore} from "../stores/index.js";

const input = ref('');
const bugStore = useBugStore();

function add() {
  emitter.emit('SHOW_BOX');
}

function search() {
  bugStore.setFilterKeyword(input.value);
}
</script>

<template>
  <header class="app-header">
    <div class="search-container">
      <input
          type="text"
          v-model="input"
          placeholder="搜索缺陷..."
          class="search-input"
          @keyup.enter="search"
      >
      <button @click="search()" class="search-btn">搜索</button>
    </div>
    <button @click="add()" class="add-btn">新增缺陷</button>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
}

.search-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  min-width: 300px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #4a90e2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.search-btn,
.add-btn {
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.search-btn {
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  color: #333;
}

.search-btn:hover {
  background-color: #eaeaea;
}

.add-btn {
  background-color: #4a90e2;
  border: 1px solid #4a90e2;
  color: white;
}

.add-btn:hover {
  background-color: #3a7bc8;
}
</style>