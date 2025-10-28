<template>
  <div class="assessment-detail-page">
    <div class="page-header">
      <el-button type="text" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        返回测评中心
      </el-button>
      <h1>测评详情</h1>
    </div>
    
    <el-card shadow="hover">
      <div class="coming-soon">
        <el-icon class="coming-soon-icon"><Document /></el-icon>
        <h2>测评详情功能开发中</h2>
        <p>我们正在为您准备详细的测评功能，敬请期待！</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowLeft, Document } from '@element-plus/icons-vue'

const router = useRouter()

const goBack = () => {
  router.push('/assessment')
}
</script>

<style scoped>
.assessment-detail-page {
  padding: var(--space-6);
}

.page-header {
  margin-bottom: var(--space-6);
}

.page-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: var(--space-4) 0;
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