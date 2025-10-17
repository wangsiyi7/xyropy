# UI设计规范文档

## 1. 设计原则

### 1.1 设计理念
- **用户中心**：以学生、教师、家长需求为核心
- **简洁易用**：界面简洁，操作直观
- **一致性**：保持视觉和交互的一致性
- **可访问性**：支持不同能力用户的使用
- **响应式**：适配多种设备和屏幕尺寸

### 1.2 设计目标
- 提升用户体验和操作效率
- 降低学习成本和使用门槛
- 增强视觉吸引力和品牌认知
- 支持无障碍访问和国际化

## 2. 视觉设计

### 2.1 色彩规范

#### 2.1.1 主色调
```css
/* 主品牌色 */
--primary-color: #667eea;        /* 主色 */
--primary-light: #8fa4f3;       /* 主色浅色 */
--primary-dark: #4c63d2;        /* 主色深色 */

/* 辅助色 */
--secondary-color: #764ba2;     /* 辅助色 */
--accent-color: #f093fb;        /* 强调色 */
--success-color: #4ade80;       /* 成功色 */
--warning-color: #fbbf24;       /* 警告色 */
--error-color: #f87171;         /* 错误色 */
--info-color: #60a5fa;          /* 信息色 */
```

#### 2.1.2 中性色
```css
/* 文字颜色 */
--text-primary: #1f2937;        /* 主要文字 */
--text-secondary: #6b7280;      /* 次要文字 */
--text-disabled: #9ca3af;       /* 禁用文字 */
--text-inverse: #ffffff;        /* 反色文字 */

/* 背景颜色 */
--bg-primary: #ffffff;          /* 主背景 */
--bg-secondary: #f9fafb;        /* 次背景 */
--bg-tertiary: #f3f4f6;         /* 三级背景 */
--bg-overlay: rgba(0, 0, 0, 0.5); /* 遮罩背景 */

/* 边框颜色 */
--border-primary: #e5e7eb;      /* 主边框 */
--border-secondary: #d1d5db;    /* 次边框 */
--border-focus: #667eea;        /* 聚焦边框 */
```

### 2.2 字体规范

#### 2.2.1 字体族
```css
/* 中文字体 */
--font-family-cn: 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif;

/* 英文字体 */
--font-family-en: 'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;

/* 等宽字体 */
--font-family-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
```

#### 2.2.2 字体大小
```css
/* 标题字体 */
--text-4xl: 2.25rem;    /* 36px - 大标题 */
--text-3xl: 1.875rem;   /* 30px - 中标题 */
--text-2xl: 1.5rem;     /* 24px - 小标题 */
--text-xl: 1.25rem;     /* 20px - 子标题 */

/* 正文字体 */
--text-lg: 1.125rem;    /* 18px - 大正文 */
--text-base: 1rem;      /* 16px - 标准正文 */
--text-sm: 0.875rem;    /* 14px - 小正文 */
--text-xs: 0.75rem;     /* 12px - 辅助文字 */
```

#### 2.2.3 字体权重
```css
--font-thin: 100;       /* 细体 */
--font-light: 300;      /* 轻体 */
--font-normal: 400;     /* 常规 */
--font-medium: 500;     /* 中等 */
--font-semibold: 600;   /* 半粗 */
--font-bold: 700;       /* 粗体 */
--font-extrabold: 800;  /* 特粗 */
```

### 2.3 间距规范

#### 2.3.1 基础间距
```css
/* 基础间距单位 */
--space-1: 0.25rem;     /* 4px */
--space-2: 0.5rem;      /* 8px */
--space-3: 0.75rem;     /* 12px */
--space-4: 1rem;        /* 16px */
--space-5: 1.25rem;     /* 20px */
--space-6: 1.5rem;      /* 24px */
--space-8: 2rem;        /* 32px */
--space-10: 2.5rem;     /* 40px */
--space-12: 3rem;       /* 48px */
--space-16: 4rem;       /* 64px */
--space-20: 5rem;       /* 80px */
--space-24: 6rem;       /* 96px */
```

#### 2.3.2 组件间距
```css
/* 组件内边距 */
--padding-xs: var(--space-2);   /* 8px */
--padding-sm: var(--space-3);   /* 12px */
--padding-md: var(--space-4);   /* 16px */
--padding-lg: var(--space-6);   /* 24px */
--padding-xl: var(--space-8);   /* 32px */

/* 组件外边距 */
--margin-xs: var(--space-2);    /* 8px */
--margin-sm: var(--space-3);    /* 12px */
--margin-md: var(--space-4);    /* 16px */
--margin-lg: var(--space-6);    /* 24px */
--margin-xl: var(--space-8);    /* 32px */
```

### 2.4 圆角规范
```css
--radius-none: 0;           /* 无圆角 */
--radius-sm: 0.125rem;      /* 2px */
--radius-md: 0.375rem;      /* 6px */
--radius-lg: 0.5rem;        /* 8px */
--radius-xl: 0.75rem;       /* 12px */
--radius-2xl: 1rem;         /* 16px */
--radius-full: 9999px;      /* 完全圆角 */
```

### 2.5 阴影规范
```css
/* 基础阴影 */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* 特殊阴影 */
--shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
--shadow-focus: 0 0 0 3px rgba(102, 126, 234, 0.1);
```

## 3. 组件设计

### 3.1 按钮组件

#### 3.1.1 按钮类型
```vue
<!-- 主要按钮 -->
<el-button type="primary" size="large">主要操作</el-button>

<!-- 次要按钮 -->
<el-button type="default" size="large">次要操作</el-button>

<!-- 危险按钮 -->
<el-button type="danger" size="large">危险操作</el-button>

<!-- 文本按钮 -->
<el-button type="text" size="large">文本按钮</el-button>
```

#### 3.1.2 按钮尺寸
```css
/* 按钮高度 */
--btn-height-sm: 2rem;      /* 32px */
--btn-height-md: 2.5rem;    /* 40px */
--btn-height-lg: 3rem;      /* 48px */

/* 按钮内边距 */
--btn-padding-sm: 0.5rem 1rem;    /* 8px 16px */
--btn-padding-md: 0.75rem 1.5rem; /* 12px 24px */
--btn-padding-lg: 1rem 2rem;      /* 16px 32px */
```

### 3.2 表单组件

#### 3.2.1 输入框
```vue
<template>
  <div class="form-group">
    <label class="form-label">用户名</label>
    <el-input
      v-model="username"
      placeholder="请输入用户名"
      :prefix-icon="User"
      clearable
    />
    <div class="form-hint">请输入3-20个字符</div>
  </div>
</template>
```

#### 3.2.2 选择器
```vue
<template>
  <div class="form-group">
    <label class="form-label">选科组合</label>
    <el-select
      v-model="selectedSubjects"
      placeholder="请选择选科组合"
      multiple
      collapse-tags
    >
      <el-option
        v-for="item in subjectOptions"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </div>
</template>
```

### 3.3 卡片组件

#### 3.3.1 基础卡片
```vue
<template>
  <div class="card">
    <div class="card-header">
      <h3 class="card-title">测评结果</h3>
      <el-button type="text" size="small">查看详情</el-button>
    </div>
    <div class="card-body">
      <div class="result-item">
        <span class="result-label">兴趣类型：</span>
        <el-tag type="primary">研究型</el-tag>
      </div>
    </div>
    <div class="card-footer">
      <el-button type="primary" size="small">重新测评</el-button>
    </div>
  </div>
</template>
```

### 3.4 导航组件

#### 3.4.1 侧边导航
```vue
<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <img src="/logo.png" alt="Logo" class="sidebar-logo" />
      <h2 class="sidebar-title">生涯规划系统</h2>
    </div>
    <el-menu
      :default-active="activeMenu"
      class="sidebar-menu"
      router
    >
      <el-menu-item index="/dashboard">
        <el-icon><House /></el-icon>
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="/assessment">
        <el-icon><Document /></el-icon>
        <span>测评中心</span>
      </el-menu-item>
      <el-menu-item index="/selection">
        <el-icon><List /></el-icon>
        <span>选科指导</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>
```

## 4. 布局设计

### 4.1 页面布局

#### 4.1.1 整体布局
```vue
<template>
  <div class="app-layout">
    <!-- 顶部导航 -->
    <header class="app-header">
      <div class="header-left">
        <el-button type="text" @click="toggleSidebar">
          <el-icon><Menu /></el-icon>
        </el-button>
        <h1 class="app-title">大余中学生涯规划系统</h1>
      </div>
      <div class="header-right">
        <el-dropdown>
          <el-avatar :src="userAvatar" />
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人设置</el-dropdown-item>
              <el-dropdown-item divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>

    <div class="app-body">
      <!-- 侧边导航 -->
      <aside class="app-sidebar" :class="{ collapsed: sidebarCollapsed }">
        <SidebarMenu />
      </aside>

      <!-- 主内容区 -->
      <main class="app-main">
        <router-view />
      </main>
    </div>
  </div>
</template>
```

#### 4.1.2 响应式布局
```css
/* 桌面端 */
@media (min-width: 1024px) {
  .app-layout {
    display: grid;
    grid-template-areas:
      "header header"
      "sidebar main";
    grid-template-columns: 250px 1fr;
    grid-template-rows: 60px 1fr;
    height: 100vh;
  }
}

/* 平板端 */
@media (max-width: 1023px) and (min-width: 768px) {
  .app-layout {
    grid-template-columns: 200px 1fr;
  }
  
  .app-sidebar.collapsed {
    transform: translateX(-100%);
  }
}

/* 移动端 */
@media (max-width: 767px) {
  .app-layout {
    grid-template-areas:
      "header"
      "main";
    grid-template-columns: 1fr;
  }
  
  .app-sidebar {
    position: fixed;
    top: 60px;
    left: 0;
    height: calc(100vh - 60px);
    z-index: 1000;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .app-sidebar:not(.collapsed) {
    transform: translateX(0);
  }
}
```

### 4.2 网格系统

#### 4.2.1 栅格布局
```vue
<template>
  <div class="grid-container">
    <div class="row">
      <div class="col-12 col-md-8">
        <div class="card">
          <h3>主要内容</h3>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card">
          <h3>侧边内容</h3>
        </div>
      </div>
    </div>
  </div>
</template>
```

#### 4.2.2 弹性布局
```css
.flex-container {
  display: flex;
  gap: var(--space-4);
}

.flex-item {
  flex: 1;
}

.flex-item-auto {
  flex: 0 0 auto;
}

.flex-item-grow {
  flex: 1 1 auto;
}

.flex-item-shrink {
  flex: 0 1 auto;
}
```

## 5. 交互设计

### 5.1 动画效果

#### 5.1.1 过渡动画
```css
/* 基础过渡 */
.transition-base {
  transition: all 0.3s ease;
}

/* 淡入淡出 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 滑动效果 */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from {
  transform: translateX(-100%);
}

.slide-leave-to {
  transform: translateX(100%);
}
```

#### 5.1.2 悬停效果
```css
.hover-lift {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.hover-scale {
  transition: transform 0.2s ease;
}

.hover-scale:hover {
  transform: scale(1.05);
}
```

### 5.2 反馈机制

#### 5.2.1 加载状态
```vue
<template>
  <div class="loading-container">
    <el-loading
      v-loading="loading"
      element-loading-text="加载中..."
      element-loading-spinner="el-icon-loading"
    >
      <div class="content">内容区域</div>
    </el-loading>
  </div>
</template>
```

#### 5.2.2 消息提示
```vue
<template>
  <div>
    <el-button @click="showSuccess">成功提示</el-button>
    <el-button @click="showError">错误提示</el-button>
    <el-button @click="showWarning">警告提示</el-button>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

const showSuccess = () => {
  ElMessage.success('操作成功！')
}

const showError = () => {
  ElMessage.error('操作失败！')
}

const showWarning = () => {
  ElMessage.warning('请注意！')
}
</script>
```

## 6. 无障碍设计

### 6.1 键盘导航
- 支持Tab键导航
- 提供焦点指示器
- 支持键盘快捷键
- 确保操作可达性

### 6.2 屏幕阅读器
- 提供语义化HTML
- 添加ARIA标签
- 提供替代文本
- 确保内容可读性

### 6.3 色彩对比
- 确保足够的色彩对比度
- 不依赖颜色传达信息
- 提供高对比度模式
- 支持色盲用户

## 7. 国际化设计

### 7.1 多语言支持
- 支持中英文切换
- 预留多语言扩展
- 考虑文字长度变化
- 适配不同书写方向

### 7.2 本地化适配
- 考虑文化差异
- 适配本地习惯
- 支持不同时区
- 处理数字格式

---

**文档版本**：V1.0  
**最后更新**：2024年3月  
**维护人员**：UI设计组