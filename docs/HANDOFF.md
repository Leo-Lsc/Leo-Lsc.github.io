# HANDOFF

**最后确认日期**：2026-12-28

## 当前目标

在单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）统一维护中英文 LaTeX 简历与个人主页，实现“本地改 `.tex` $\rightarrow$ 自动输出 `public/cv.pdf` 与 `public/cv-zh.pdf` $\rightarrow$ `git push` 自动上线”。

## 已确认状态（2026-12-28 实测核验）

* **仓库整合与规范挂载**：已将 `Leo-Lsc.github.io` 完整 Git 历史迁入 `/Users/leo/Desktop/Resume` 并执行 `agent-kit attach`（软链已写入 `.git/info/exclude`）。
* **简历与网站 PDF 同源流水线**：
  * `resume/cv.tex`（`pdflatex`）$\rightarrow$ `public/cv.pdf`（保持原外链 `/cv.pdf` 向后兼容）。
  * `resume/cv-zh.tex`（`xelatex`）$\rightarrow$ `public/cv-zh.pdf`。
  * `.vscode/settings.json` 已设 `outDir` 为 `%WORKSPACE_FOLDER%/public` 并开启 `onBuilt` 自动清理中间文件；`package.json` 提供 `npm run build:cv` 一键重编双版 PDF。
  * 学位与署名核实：HKUST 确认为 `理学硕士` / `M.Sc.`；CUHK-Shenzhen 确认为 `计算机科学与技术 工学学士` / `B.Eng. in Computer Science and Engineering`；`SimulCost` 已标 `Yadi Cao†*`、`Rose Yu*`，`MM-Detect` 已标 `Lichao Sun*`、`Benyou Wang*`；邮箱统一为 `slaiag@connect.ust.hk`。
  * `Internships` / `实习经历` 骨架已在两份 `.tex` 中保留并注释，确保当前线上公开 PDF 无任何 `[待填写]` 占位符。
* **前端代码排障、性能优化与 Apple 极简视觉升级**（按要求暂未改动正文叙述内容）：
  * **修复导航重载与高亮 Bug**：移除 `TopNav` 点击姓名强制 `location.reload()` 整页刷新的问题，改为平滑回顶；重写 `rAF` 节流 scroll-spy，修复原 `-30% 0px -60% 0px` 观察器在页面底部无法高亮 `CV` / `Misc` 及多章节同时高亮的问题，补齐移动端菜单 `Escape` 与视口放大自动收起。
  * **修复主题切换首屏叠影与监听泄漏**：`ThemeToggle` 改为纯 CSS `dark:` 控制日月图标显隐，消除模块脚本执行前双图标重叠闪烁；`localStorage` 增加 `try/catch` 容错；用 `AbortController` 清理 `matchMedia` 监听；补齐 `color-scheme: light/dark` 使原生滚动条随主题切换。
  * **性能与 SEO 修复**：`astro.config.mjs` 修正 `site` 为 `https://sichenglai.com`（原 `Leo-Lsc.github.io` 触发 301 跳转），补齐 `<link rel="canonical">`；`Sidebar` 头像补齐 `width/height` 消除 CLS；Google Fonts 改为非阻塞加载并补齐 `SF Pro Text` / `PingFang SC` 系统字体回退；修复 `Experiences` 列表 `list-inside` 多行回退缩进错位，日期列启用 `tabular-nums`。
  * **视觉与双版简历入口**：升级为 Apple HIG 中性极简色板与 `1px` 细边框体系（按钮对比度提升至 WCAG AA+）；`#cv` 新增中英文双卡片（支持在线预览与规范文件名 `Sicheng_Lai_CV_EN.pdf` / `Sicheng_Lai_CV_ZH.pdf` 下载）。

## 有效边界与约定

* 简历更新后须确保 `public/cv.pdf` 与 `public/cv-zh.pdf` 已同步重编且单页零警告（`npm run build:cv`）。
* 前端改动交付前须通过 `npm run build` 零报错，并在桌面端与窄屏视口下实测明暗主题与交互。

## 待办事项

1. **填入新实习经历**：后续在 `resume/cv.tex` 与 `resume/cv-zh.tex` 取消 `Internships` / `实习经历` 注释并填入正式内容，重编 PDF 后 `git push`。
2. **同步更新网站正文内容**：待用户重整完简历叙述后，同步更新 `src/pages/index.astro` 与 `src/data/profile.ts`（如邮箱、港科大硕士经历、论文通讯星号等正文信息）。

## 关键入口

* 简历源码：`resume/cv.tex`、`resume/cv-zh.tex`（一键构建：`npm run build:cv`）
* 线上 PDF：`public/cv.pdf`、`public/cv-zh.pdf`
* 网站页面与样式：`src/pages/index.astro`、`src/styles/global.css`、`src/components/TopNav.astro`
