<script setup>
import {useBugStore} from "../stores/index.js";
import {emitter} from "../eventBus.js";

const bugStore = useBugStore();

function remove(id) {
  bugStore.bugs = bugStore.bugs.filter(bug => bug.id !== id);
}

function edit(id) {
  emitter.emit('EDIT_BUG', id);
}

const levelMap = {
  '1': '轻微',
  '2': '普通',
  '3': '严重'
};

const priorityMap = {
  '1': '低',
  '2': '中',
  '3': '高',
  '4': '紧急'
};

const statusMap = {
  '1': '待处理',
  '2': '处理中',
  '3': '待验证',
  '4': '已关闭'
};
</script>

<template>
  <div class="table-container">
    <table class="bugs-table">
      <thead>
      <tr>
        <th>ID</th>
        <th>缺陷标题</th>
        <th>缺陷描述</th>
        <th>缺陷等级</th>
        <th>优先级</th>
        <th>缺陷状态</th>
        <th>操作</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="bug in bugStore.filterBugs" :key="bug.id">
        <td>{{bug.id}}</td>
        <td>{{bug.title}}</td>
        <td class="desc-cell">{{bug.desc}}</td>
        <td>{{levelMap[bug.level]}}</td>
        <td>{{priorityMap[bug.priority]}}</td>
        <td>{{statusMap[bug.status]}}</td>
        <td class="actions-cell">
          <button @click="edit(bug.id)" class="edit-btn">编辑</button>
          <button @click="remove(bug.id)" class="delete-btn">删除</button>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-container {
  margin: 0 24px;
  overflow-x: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.bugs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.bugs-table th,
.bugs-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.bugs-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #333;
}

.bugs-table tr:hover {
  background-color: #f5f7fa;
}

.desc-cell {
  max-width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.actions-cell {
  white-space: nowrap;
}

.edit-btn,
.delete-btn {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  margin-right: 8px;
}

.edit-btn {
  background-color: #e7f1ff;
  border: 1px solid #c2d9ff;
  color: #1a73e8;
}

.edit-btn:hover {
  background-color: #d0e3ff;
}

.delete-btn {
  background-color: #fce8e6;
  border: 1px solid #f5c0b8;
  color: #d93025;
}

.delete-btn:hover {
  background-color: #f9d2ce;
}
</style>