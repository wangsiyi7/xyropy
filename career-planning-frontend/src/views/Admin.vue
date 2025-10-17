<template>
  <div class="admin-page">
    <div class="page-header">
      <h1>系统管理</h1>
      <p>管理系统用户、数据和配置</p>
    </div>
    
    <el-card shadow="hover">
      <div class="coming-soon">
        <el-icon class="coming-soon-icon"><Setting /></el-icon>
        <h2>系统管理功能开发中</h2>
        <p>我们正在为您准备完善的系统管理功能，敬请期待！</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Setting } from '@element-plus/icons-vue'
</script>

<style scoped>
.admin-page {
  padding: var(--space-6);
}

.page-header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.page-header p {
  font-size: 16px;
  color: var(--text-secondary);
  margin: 0;
}

.coming-soon {
  text-align: center;
  padding: var(--space-12);
}

.coming-soon-icon {
  font-size: 64px;
  color: var(--primary-color);
  margin-bottom: var(--space-4);
}

.coming-soon h2 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.coming-soon p {
  font-size: 16px;
  color: var(--text-secondary);
  margin: 0;
}
</style>