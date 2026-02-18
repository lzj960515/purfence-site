# Idea

## 需求描述（原文）

**标题**：添加产品截图到落地页

## 目标
将 Purfence 产品截图整合到落地页的各个展示区域，增强产品的视觉呈现和功能说明。

## 背景情况
已经通过 Playwright 自动化探索了 Purfence 网页端，并截取了 11 张高质量的全页截图。这些截图展示了 Purfence 的核心功能和界面设计。

## 可用截图清单

### 📍 截图位置
```
~/Documents/purfence/purfence-site/worktrees/purfence-site/purfence-website/public/
```

### 📸 截图列表（已复制到 public 目录）

| 文件名 | 大小 | 功能说明 | 建议用途 |
|--------|------|----------|----------|
| `purfence-02-home.png` | 66KB | 主界面/首页 | Hero 区域、产品总览 |
| `purfence-final-home.png` | 33KB | 最终主界面 | Hero 区域备选 |
| `purfence-04-button-7-Write-code.png` | 27KB | Write Code 功能 | 功能特性 - 代码开发 |
| `purfence-04-button-8-Analyze-data.png` | 28KB | Analyze Data 功能 | 功能特性 - 数据分析 |
| `purfence-04-button-2-新建对话.png` | 66KB | 新建对话功能 | 功能特性 - AI 对话 |
| `purfence-04-button-3-历史对话.png` | 33KB | 历史对话记录 | 功能特性 - 历史管理 |
| `purfence-04-button-5-GLM.png` | 34KB | GLM 模型选择 | 功能特性 - 多模型支持 |
| `purfence-01-initial.png` | 311KB | 初始引导界面 | 用户体验流程展示 |
| `purfence-03-projects.png` | 310KB | 项目列表 | 项目管理功能 |
| `purfence-detailed.png` | 287KB | 详细界面 | 备用大图 |
| `purfence-screenshot.png` | 287KB | 截图 | 备用大图 |

## 整合方案

### 1. 首页（index.astro）

**Hero 区域**
- 使用：`purfence-02-home.png` 或 `purfence-final-home.png`
- 位置：Hero 区域右侧或作为背景
- 效果：展示完整的工作界面，给用户直观的产品印象
- 文案配合："AI 驱动的项目管理与协作平台"

**核心功能展示区**
建议使用卡片式布局，每个功能配一张截图：

```
功能 1: AI 对话系统
- 图片：/purfence-04-button-2-新建对话.png
- 标题：智能对话
- 描述：创建和管理 AI 对话会话，支持多种 AI 模型

功能 2: 代码开发
- 图片：/purfence-04-button-7-Write-code.png
- 标题：智能编码
- 描述：AI 辅助代码生成，快速编写和调试代码

功能 3: 数据分析
- 图片：/purfence-04-button-8-Analyze-data.png
- 标题：数据洞察
- 描述：AI 驱动的数据分析，智能可视化
```

### 2. 功能页（features.astro）

**详细功能展示**
- 每个功能区块配 1-2 张相关截图
- 使用图文混排的方式
- 可以添加图片放大查看功能

**建议布局**：
```
[图片]  [功能说明]
[功能说明]  [图片]
[图片]  [功能说明]
```

使用截图：
- AI 对话：`purfence-04-button-2-新建对话.png` + `purfence-04-button-3-历史对话.png`
- 代码开发：`purfence-04-button-7-Write-code.png`
- 数据分析：`purfence-04-button-8-Analyze-data.png`
- 模型支持：`purfence-04-button-5-GLM.png`

### 3. 下载页（download.astro）

**产品预览区**
- 使用：`purfence-02-home.png` 作为主界面预览
- 添加截图轮播或画廊
- 展示产品的实际使用场景

### 4. 关于页（about.astro）

**产品故事区**
- 使用：`purfence-01-initial.png`（引导界面）
- 展示用户体验流程
- 强调产品的易用性

## 技术实现建议

### 图片引用
```astro
<img src="/purfence-02-home.png" alt="Purfence 主界面" />
```

### 响应式处理
```astro
<picture>
  <source srcset="/purfence-02-home.png" media="(min-width: 768px)" />
  <img src="/purfence-02-home.png" alt="Purfence 主界面" loading="lazy" />
</picture>
```

### 性能优化
1. **懒加载**：使用 `loading="lazy"` 属性
2. **图片压缩**：可以考虑将 PNG 转换为 WebP 格式
3. **响应式图片**：根据屏幕尺寸加载不同大小的图片
4. **CDN 加速**：部署后使用 Cloudflare 的图片优化

## 交互增强建议

1. **图片放大查看**
   - 点击图片可以放大查看细节
   - 使用 Lightbox 或 Modal 组件

2. **截图轮播**
   - 首页 Hero 区域可以添加截图轮播
   - 自动切换展示不同功能

3. **悬停效果**
   - 鼠标悬停时图片轻微放大
   - 添加阴影或边框效果

## 验收标准

- ✅ Hero 区域展示主界面截图
- ✅ 功能特性区域至少展示 3 张核心功能截图
- ✅ 所有图片正确加载，无 404 错误
- ✅ 图片响应式适配（移动端/桌面端）
- ✅ 图片添加了合适的 alt 文本（SEO 和可访问性）
- ✅ 图片懒加载，不影响页面性能
- ✅ 页面加载速度良好（Lighthouse 性能分数 90+）

## 注意事项

1. **版权和隐私**：确认截图中没有敏感信息或隐私数据
2. **品牌一致性**：截图风格与落地页设计保持一致
3. **更新维护**：后续产品更新时，需要同步更新截图
4. **文件大小**：注意图片文件大小，避免影响加载速度

## 优先级

**P1（高优先级）**：首页 Hero 区域和核心功能展示区
**P2（中优先级）**：功能详情页的截图整合
**P3（低优先级）**：交互增强（放大、轮播等）

## 相关 Issue

- 依赖：Issue 86e81gm6hvk0kj（Purfence 官网落地页）需要先完成基础页面开发
