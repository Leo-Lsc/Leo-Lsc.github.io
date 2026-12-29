# HANDOFF

**最后确认日期**：2026-12-30

## 当前目标

以单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）为唯一权威事实源，持续维护 GitHub 仓库、个人网站、中英文 LaTeX/PDF 简历、Google Scholar 与 LinkedIn 五端一致性，并通过四层体系化 `profile-audit` 技能保障零 Bug 与长期高质量交付。

## 已确认状态（2026-12-30 实测核验）

* **双语 LaTeX 简历精修与 ATS 文本层核验**：
  * `resume/cv.tex`、`resume/cv-zh.tex` 与 `src/pages/index.astro` 中 `SimulCost` 标题已统一更新为 ICML 2026 PMLR 终版：`SimulCost: A Cost-Aware Benchmark and Toolkit for Automating Physics Simulations with LLMs`。
  * 第二篇论文《Both Text and Images Leaked!》在双语简历中统一将两项会议置于右侧双行顶对齐（`ICML 2025 DIG-BUGs Workshop (Oral) &` / `EMNLP 2025 Findings`），底部链接行保持纯蓝超链接；参数空间融合全文统一为“权重平均” / `weight averaging`；精修了中英文重复措辞、数学减号（`$-$51.4\%`）与 PDF ATS 文本层空格（消除 `Contribution*`、`作者*`、`on∼80k` 粘连）。
  * 实测编译输出 `public/cv.pdf` 与 `public/cv-zh.pdf` 均严格维持 **1 页**（约 96% 填充度）、**零 LaTeX `Overfull/Underfull \hbox` 警告**，并通过原生 PDFKit ATS 文本层提取校验。
* **个人主页与 GitHub 仓库工程质量升级**：
  * `src/data/profile.ts` 新增 `linkedinUrl: "https://www.linkedin.com/in/sicheng-lai/"`；`src/components/Sidebar.astro` 重构为单行水平极简 4 图标栏（`Google Scholar` · `GitHub` · `LinkedIn` · `Email`）；`src/pages/index.astro` 的 `About` 合入腾讯 `CSIG: YouTu Lab & ima` 多模态大模型后训练实习概述（导师 `Dr. Peng Peng` 保持纯文本，不挂非公开外链）。
  * 修复了 `src/components/TopNav.astro` 页底短章节（`Misc`）Scroll-Spy 死初始值覆盖 Bug 并加入平滑滚动点击锁与 `resize` 同步；`src/layouts/BaseLayout.astro` 补齐 `Skip to main content` 无障碍跳转、`og:image` 与 `twitter:image`；`README.md`、`LICENSE` 与 `package.json` 协议声明及 Markdown 链接格式全部规范对齐。
* **Google Scholar（`user=41jUaQ0AAAAJ`）与 LinkedIn（`/in/sicheng-lai/`）逐字同步完成**：
  * **Google Scholar**：高清头像已重传（`citpid=3`）；单位更新为 `M.Sc. Student, The Hong Kong University of Science and Technology`；`slaiag@connect.ust.hk` 邮箱已验证生效；`Homepage` 为 `https://sichenglai.com/`；方向精简为 `Multimodal LLM`、`Reinforcement Learning`、`AI for Science`；两篇论文主表与详情页元数据干净、无作者名 `*` 号，5 位核心合作者正常关联。
  * **LinkedIn**：公开 URL 精简为 `sicheng-lai`（无副语言页）；`Headline` 精简为 `M.Sc. @ HKUST | B.Eng. @ CUHK-Shenzhen`；`Featured` 三张精选卡片（`MM-Detect (EMNLP 2025)`、`SimulCost (ICML 2026)`、`Personal Website`）标题单行无截断且全部加载清晰缩略图；`Publications` 采用规范 `†` / `*` 作者右上角上标与第二行 `† Equal contribution · * Corresponding author` 图例；`About`、`Experience`（腾讯实习统一 `without weight averaging` + 4 段已封口历史科研/助教经历 + 深圳地点格式统一）、`Education`、`Honors & Awards` 与 8 项宏观 `Skills` 全字面复核无误。
* **`/profile-audit` 四层体系化重构（`L0 → L1 → L2 → L3`）**：
  * `/Users/leo/Desktop/Skills/skills/profile-audit` 已重构为覆盖五端的四层审查体系（`L0 零 Bug 门禁`、`L1 五端事实与时效同步`、`L2 语病拼写与术语统一`、`L3 前端代码质量与多视口体验`）；`audit_profile.py` 新增 `dist/index.html` DOM/锚点/OpenGraph 校验、PDF ATS 文本层校验、Markdown GFM 裸链接粘连拦截与软 404 检测，全量 `--build` **PASS**。

## 有效边界与约定

* 修改双语简历前先阅读 `resume/AGENTS.md`；每次更新简历或网站后运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`；显式调用 `/profile-audit` 时按四层体系执行五端全量审查。
* **共同一作顺位跨端豁免约定**（已固化入 `resume/AGENTS.md` 与 `profile-audit/SKILL.md`）：《Both Text and Images Leaked!》在 **Google Scholar 与 LinkedIn** 保持官方出版印刷顺位（`Dingjie Song†, Sicheng Lai†, ...`，Scholar 不带符号）；在**本地双语简历与个人主页**保留本人置前并标 `†`（`Sicheng Lai†, Dingjie Song†, ...`）。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

* 暂无未结项待办（可选：在 GitHub 仓库主页右侧 `About` 设置栏手动填入 Website `https://sichenglai.com` 与简短描述）。

## 关键入口

* 简历源码与写作规范：`resume/cv.tex`、`resume/cv-zh.tex`、`resume/AGENTS.md`（构建：`npm run build:cv`）
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 网站数据与组件：`src/data/profile.ts`、`src/components/Sidebar.astro`、`src/components/TopNav.astro`、`src/pages/index.astro`
