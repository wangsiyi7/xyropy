<template>
  <div class="planning-page">
    <div class="page-header">
      <h1>生涯规划</h1>
      <p>制定个性化的生涯发展计划，实现人生目标</p>
    </div>
    
    <el-card shadow="hover">
      <div class="coming-soon">
        <el-icon class="coming-soon-icon"><TrendCharts /></el-icon>
        <h2>生涯规划功能开发中</h2>
        <p>我们正在为您准备智能的生涯规划工具，敬请期待！</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { TrendCharts } from '@element-plus/icons-vue'
</script>

<style scoped>
.planning-page {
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