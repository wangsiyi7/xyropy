<template>
  <div class="major-page">
    <div class="page-header">
      <h1>专业探索</h1>
      <p>了解不同专业的特点、就业前景和发展方向</p>
    </div>
    
    <el-card shadow="hover">
      <div class="coming-soon">
        <el-icon class="coming-soon-icon"><Reading /></el-icon>
        <h2>专业探索功能开发中</h2>
        <p>我们正在为您准备丰富的专业信息，敬请期待！</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Reading } from '@element-plus/icons-vue'
</script>

<style scoped>
.major-page {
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