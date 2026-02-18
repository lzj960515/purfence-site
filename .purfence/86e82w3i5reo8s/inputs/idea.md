# Idea

## 需求描述（原文）

**标题**：创建 Purfence 产品落地页并部署到 Cloudflare

## 目标
创建一个高质量的 Purfence 产品落地页，用于产品介绍、功能展示和下载，最终部署到 Cloudflare Pages。

## 核心需求

### 1. 页面结构
- **首页/Hero 区块**：
  - 醒目的产品名称和标语
  - 简洁的产品描述（AI 企业组织操作系统）
  - CTA 按钮（立即下载、查看 GitHub）
  - 视觉效果要现代、科技感

- **功能介绍区块**：
  - 核心能力展示（组织化协作、任务闭环、动态扩展、本地优先、可治理）
  - 三层架构说明（治理层、执行层、能力层）
  - 配图或图标

- **下载区块**：
  - 从 GitHub Releases 获取最新版本
  - 提供不同平台的安装包下载（macOS、Windows、Linux）
  - 显示版本号和更新日期
  - 链接到完整 Release 页面

- **页脚**：
  - GitHub 仓库链接：https://github.com/lzj960515/purfence
  - 版权信息
  - 其他社交链接（如果有）

### 2. 技术要求
- **技术栈**：使用 Astro 框架（性能优异，Cloudflare 完美支持）
- **样式**：现代 CSS/Tailwind CSS，响应式设计
- **动画**：适度的交互动画，不要太花哨但要有科技感
- **SEO**：完善的 meta 标签、Open Graph 标签
- **性能**：Lighthouse 分数 90+

### 3. 设计要求
- **风格**：现代、简洁、科技感、专业
- **配色**：与 Purfence 品牌一致（如果没有品牌色，建议使用蓝紫色调）
- **排版**：清晰的信息层级，易读性好
- **响应式**：完美支持桌面、平板、手机

### 4. 部署要求
- 部署到 Cloudflare Pages
- 配置自动构建（push 到 main 分支自动部署）
- 配置自定义域名（如果有）
- 确保 HTTPS 正常

### 5. GitHub 集成
- 在页面中明确展示 GitHub 仓库链接
- 下载区块链接到 GitHub Releases
- 可以考虑添加 GitHub Star 按钮

## 技能需求
- 可能需要安装 UI/UX 设计相关的 skill
- 可能需要安装 Astro/Tailwind 相关的 skill
- 可能需要安装 Cloudflare 部署相关的 skill

## 参考资源
- GitHub 仓库：https://github.com/lzj960515/purfence
- 本地代码：~/purfence
- 产品定位：AI 企业组织操作系统

## 验收标准
- ✅ 页面在本地可以正常运行
- ✅ 所有区块内容完整
- ✅ 下载链接正确指向 GitHub Releases
- ✅ 响应式设计在各设备上表现良好
- ✅ 成功部署到 Cloudflare Pages
- ✅ Lighthouse 性能分数 90+
- ✅ SEO meta 标签完整
