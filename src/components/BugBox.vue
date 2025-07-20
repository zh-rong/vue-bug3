<script setup>
import { useBugStore } from "../stores/index.js";
import { reactive, ref } from "vue";
import { emitter } from "../eventBus.js";
import { onMounted, onUnmounted } from "vue";

const bugStore = useBugStore();
const show = ref(false);

let bug = reactive({
  title: "",
  desc: "",
  level: "",
  status: "",
  priority: "",
});

// 错误状态
const errors = reactive({
  title: "",
  desc: "",
  level: "",
  status: "",
  priority: "",
});

// 验证函数
function validate() {
  let isValid = true;

  if (!bug.title.trim()) {
    errors.title = "缺陷标题不能为空";
    isValid = false;
  } else {
    errors.title = "";
  }

  if (!bug.desc.trim()) {
    errors.desc = "缺陷描述不能为空";
    isValid = false;
  } else {
    errors.desc = "";
  }

  if (!bug.level) {
    errors.level = "请选择缺陷等级";
    isValid = false;
  } else {
    errors.level = "";
  }

  if (!bug.priority) {
    errors.priority = "请选择优先级";
    isValid = false;
  } else {
    errors.priority = "";
  }

  if (!bug.status) {
    errors.status = "请选择缺陷状态";
    isValid = false;
  } else {
    errors.status = "";
  }

  return isValid;
}

// 验证单个字段
function validateField(field) {
  switch (field) {
    case 'title':
      errors.title = !bug.title.trim() ? "缺陷标题不能为空" : "";
      break;
    case 'desc':
      errors.desc = !bug.desc.trim() ? "缺陷描述不能为空" : "";
      break;
    case 'level':
      errors.level = !bug.level ? "请选择缺陷等级" : "";
      break;
    case 'priority':
      errors.priority = !bug.priority ? "请选择优先级" : "";
      break;
    case 'status':
      errors.status = !bug.status ? "请选择缺陷状态" : "";
      break;
  }
}

function save(event) {
  event.preventDefault();

  // 先验证表单
  if (!validate()) {
    return;
  }

  if (bug.id) {
    let item = bugStore.bugs.value.find(b => b.id === bug.id);
    Object.assign(item, bug);
  } else {
    bugStore.bugs.push({ id: Date.now(), ...bug });
  }

  invertBoxShow();
}

function invertBoxShow() {
  Object.assign(bug, {
    title: "",
    desc: "",
    level: "",
    status: "",
    priority: ""
  });
  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key] = "";
  });
  show.value = !show.value;
}

onMounted(() => {
  emitter.on("SHOW_BOX", () => {
    invertBoxShow();
  });

  emitter.on("EDIT_BUG", (id) => {
    const foundBug = bugStore.bugs.values().find(bug => bug.id === id);
    if (foundBug) {
      Object.assign(bug, { ...foundBug });
    }
    show.value = true;
  });
});

onUnmounted(() => {
  emitter.off("SHOW_BOX");
  emitter.off("EDIT_BUG");
});
</script>

<template>
  <div v-if="show" class="modal-overlay" @click.self="invertBoxShow">
    <div class="modal-container">
      <div class="modal-header">
        <h2>{{ bug.id ? '编辑缺陷' : '新增缺陷' }}</h2>
        <button class="close-btn" @click="invertBoxShow">&times;</button>
      </div>

      <form @submit.prevent="save" class="modal-form">
        <div class="form-group">
          <label for="title">缺陷标题 <span class="required">*</span></label>
          <input
              id="title"
              type="text"
              v-model="bug.title"
              :class="{ 'error': errors.title }"
              @blur="validateField('title')"
          >
          <div v-if="errors.title" class="error-message">{{ errors.title }}</div>
        </div>

        <div class="form-group">
          <label for="desc">缺陷描述 <span class="required">*</span></label>
          <textarea
              id="desc"
              v-model="bug.desc"
              rows="3"
              :class="{ 'error': errors.desc }"
              @blur="validateField('desc')"
          ></textarea>
          <div v-if="errors.desc" class="error-message">{{ errors.desc }}</div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="level">缺陷等级 <span class="required">*</span></label>
            <select
                id="level"
                v-model="bug.level"
                :class="{ 'error': errors.level }"
                @change="validateField('level')"
            >
              <option value="" disabled selected>请选择</option>
              <option value="1">轻微</option>
              <option value="2">普通</option>
              <option value="3">严重</option>
            </select>
            <div v-if="errors.level" class="error-message">{{ errors.level }}</div>
          </div>

          <div class="form-group">
            <label for="priority">优先级 <span class="required">*</span></label>
            <select
                id="priority"
                v-model="bug.priority"
                :class="{ 'error': errors.priority }"
                @change="validateField('priority')"
            >
              <option value="" disabled selected>请选择</option>
              <option value="1">低</option>
              <option value="2">中</option>
              <option value="3">高</option>
              <option value="4">紧急</option>
            </select>
            <div v-if="errors.priority" class="error-message">{{ errors.priority }}</div>
          </div>

          <div class="form-group">
            <label for="status">缺陷状态 <span class="required">*</span></label>
            <select
                id="status"
                v-model="bug.status"
                :class="{ 'error': errors.status }"
                @change="validateField('status')"
            >
              <option value="" disabled selected>请选择</option>
              <option value="1">待处理</option>
              <option value="2">处理中</option>
              <option value="3">待验证</option>
              <option value="4">已关闭</option>
            </select>
            <div v-if="errors.status" class="error-message">{{ errors.status }}</div>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="cancel-btn" @click="invertBoxShow">取消</button>
          <button type="submit" class="submit-btn">保存</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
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

.modal-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  width: 600px;
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  animation: modalFadeIn 0.3s ease-out;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #eee;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #999;
  padding: 0;
  line-height: 1;
}

.close-btn:hover {
  color: #666;
}

.modal-form {
  padding: 16px 24px;
  box-sizing: border-box;
}

.form-group {
  margin-bottom: 16px;
  padding: 0 4px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #4a90e2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.form-group textarea {
  min-height: 80px;
  resize: vertical;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.cancel-btn,
.submit-btn {
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.cancel-btn {
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  color: #666;
}

.cancel-btn:hover {
  background-color: #eaeaea;
}

.submit-btn {
  background-color: #4a90e2;
  border: 1px solid #4a90e2;
  color: white;
}

.submit-btn:hover {
  background-color: #3a7bc8;
  border-color: #3a7bc8;
}

.required {
  color: #f56c6c;
  margin-left: 4px;
}

.error {
  border-color: #f56c6c !important;
}

.error-message {
  color: #f56c6c;
  font-size: 12px;
  margin-top: 4px;
  height: 16px;
}
</style>