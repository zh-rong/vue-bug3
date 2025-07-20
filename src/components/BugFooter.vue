<script setup>
import {useBugStore} from "../stores/index.js";

const bugStore = useBugStore();
</script>

<template>
  <footer class="app-footer">
    当前bug总数 {{bugStore.bugTotal}} 个，已解决 {{bugStore.closedBugNum}} 个
  </footer>
</template>

<style scoped>
.app-footer {
  padding: 16px 24px;
  margin-top: 24px;
  background-color: #f8f9fa;
  text-align: center;
  color: #666;
  font-size: 14px;
  border-top: 1px solid #eee;
}
</style>