# HANDOFF

**最后确认日期**：2026-12-28

## 当前目标

在单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）统一维护中英文 LaTeX 简历与个人主页，实现“本地改 `.tex` $\rightarrow$ 自动输出 `public/cv.pdf` 与 `public/cv-zh.pdf` $\rightarrow$ `git push` 自动上线”。

## 已确认状态（2026-12-28 实测核验）

* **仓库整合与规范挂载**：已将 `Leo-Lsc.github.io` 完整 Git 历史迁入 `/Users/leo/Desktop/Resume` 并执行 `agent-kit attach`（软链已写入 `.git/info/exclude`）。
* **简历与网站 PDF 同源流水线**：
  * `resume/cv.tex`（`pdflatex`）$\rightarrow$ `public/cv.pdf`（保持 `/cv.pdf` 外链向后兼容）。
  * `resume/cv-zh.tex`（`xelatex`）$\rightarrow$ `public/cv-zh.pdf`。
  * `.vscode/settings.json` 已设 `outDir` 为 `%WORKSPACE_FOLDER%/public` 并开启 `onBuilt` 自动清理中间文件；`package.json` 提供 `npm run build:cv` 一键重编双版 PDF。
  * 学位与署名核实：HKUST 确认为 `理学硕士` / `M.Sc.`；CUHK-Shenzhen 确认为 `计算机科学与技术 工学学士` / `B.Eng. in Computer Science and Engineering`；`SimulCost` 按用户确认标 `Yadi Cao†`、`Rose Yu*`，`MM-Detect` 标 `Lichao Sun*`、`Benyou Wang*`；简历与网站侧边栏邮箱统一为 `slaiag@connect.ust.hk`。
  * `Internships` / `实习经历` 骨架已在两份 `.tex` 中保留并注释，确保当前线上公开 PDF 无任何占位文字。
* **网站信息架构与内容更新**：
  * `About`：已更新为港科大（HKUST）大数据科技理学硕士在读、本科毕业于港中深（CUHK-Shenzhen）计算机科学与技术工学学士，保留 UCSD 与港中深科研简介，移除末尾求职找实习文案。
  * 原 `Experiences` 拆分为独立的 **`Updates`**（按 `YYYY.MM` 年月粒度的极简双栏动态时间线，数据集中维护于 `src/data/content.ts` 的 `updates` 数组，包含 HKUST 入学、港中深毕业、ICML 2026 / EMNLP 2025 Findings / ICML 2025 DIG-BUGs Oral 接收及 UCSD 交换等核实时间点）与独立的 **`Education`**（包含 HKUST M.Sc.、CUHK-Shenzhen B.Eng. 及荣誉、UC San Diego 交换），移除了原清华实习及冗长科研项目条目。
  * `#cv` 提供中英文双版简历卡片（支持在线预览与 `Sicheng_Lai_CV_EN.pdf` / `Sicheng_Lai_CV_ZH.pdf` 规范文件名下载）。
* **前端工程与 Apple 极简视觉**：已修复导航重载、scroll-spy 底部失灵、主题图标首屏叠影、头像 CLS、Canonical 域名 301 与列表换行缩进，升级为 Apple HIG 中性极简色板与 `1px` 细边框体系。

## 有效边界与约定

* 简历更新后须确保 `public/cv.pdf` 与 `public/cv-zh.pdf` 已同步重编且单页零警告（`npm run build:cv`）。
* 新增个人近况/实习入职/论文接收动态时，直接在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`。
* 前端改动交付前须通过 `npm run build` 零报错，并在桌面端与窄屏视口下实测交互。

## 待办事项

1. **填入新实习经历**：后续入职新实习后，在 `resume/cv.tex` 与 `resume/cv-zh.tex` 取消 `Internships` / `实习经历` 注释填入内容，并在 `src/data/content.ts` 的 `updates` 顶部补一行 `YYYY.MM` 入职动态，重编 PDF 后 `git push`。

## 关键入口

* 简历源码：`resume/cv.tex`、`resume/cv-zh.tex`（一键构建：`npm run build:cv`）
* 动态与导航数据：`src/data/content.ts`、`src/data/profile.ts`
* 网站页面与样式：`src/pages/index.astro`、`src/styles/global.css`、`src/components/TopNav.astro`
