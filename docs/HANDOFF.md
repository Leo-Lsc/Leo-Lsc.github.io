# HANDOFF

**最后确认日期**：2026-12-29

## 当前目标

以单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）为唯一权威事实源，持续维护中英文 LaTeX 简历、个人网站以及 Google Scholar 与 LinkedIn 四端同步，通过 `profile-audit` 自动化构建巡检与多视口验收保障长期一致性。

## 已确认状态（2026-12-29 实测核验）

* **双语 LaTeX 简历精修与论文双行右对齐排版**：
  * `resume/cv.tex`、`resume/cv-zh.tex` 与 `src/pages/index.astro` 中 `SimulCost` 标题已统一更新为 ICML 2026 PMLR 终版：`SimulCost: A Cost-Aware Benchmark and Toolkit for Automating Physics Simulations with LLMs`。
  * 第二篇论文《Both Text and Images Leaked!》在双语简历中统一将两项会议置于右侧双行顶对齐（第一行 `ICML 2025 DIG-BUGs Workshop (Oral) &`，第二行 `EMNLP 2025 Findings`），底部链接行保持纯粹的蓝色超链接，与首篇论文视觉完全对称；全篇将参数空间融合统一表述为“权重平均” / `weight averaging`（消除 `ensemble` 与 `Model Soup` 混用），并精修了英文句式与数学减号（`$-$51.4\%`）。
  * 实测编译输出 `public/cv.pdf`（Letter，`pdflatex`）与 `public/cv-zh.pdf`（A4，`xelatex`，国标简体 `PingFangSC-Regular/Semibold` + `Helvetica Neue` 两端对齐）均严格维持 **1 页**（约 96% 填充度）、**零 LaTeX `Overfull/Underfull \hbox` 警告**。
* **个人主页社交入口、`About` 导师外链与 OpenGraph 升级**：
  * `src/data/profile.ts` 已新增规范化 `linkedinUrl: "https://www.linkedin.com/in/sicheng-lai/"`。
  * `src/components/Sidebar.astro` 已重构为姓名正下方单行水平极简 4 图标栏（`Google Scholar` · `GitHub` · `LinkedIn` · `Email`，`32×32` `w-8 h-8 rounded-lg` 轻悬停按钮 + `16×16` 单色 `currentColor` SVG，配齐 `aria-label`、`title` 与 `rel="noopener noreferrer"`）。
  * `src/pages/index.astro` 的 `About` 已合入腾讯 `CSIG: YouTu Lab & ima` 多模态大模型后训练实习段落（提及导师 `Dr. Peng Peng`，因无公开可访问的学术主页故保持纯文本不挂死链）；`src/layouts/BaseLayout.astro` 已补齐 `og:image` 与 `twitter:image` 元标签；`README.md` 已修复裸写 URL 与中文括号粘连导致的 GFM 断链。
* **Google Scholar（`user=41jUaQ0AAAAJ`）在线同步完成**：
  * 头像已重传（`citpid=3`，`256×256`）；`Affiliation` 更新为 `M.Sc. Student, The Hong Kong University of Science and Technology`；`slaiag@connect.ust.hk` 邮箱已验证生效（显示 `在 connect.ust.hk 的电子邮件经过验证`）；`Homepage` 为 `https://sichenglai.com/`；`Areas of interest` 精简为三项宏观核心方向：`Multimodal LLM`、`Reinforcement Learning`、`AI for Science`。
  * 两篇论文正式大小写标题、发表年份（`2026` / `2025`）、规范会议名称已对齐，作者名手敲 `*` 已清除，5 位核心合作者正常关联。
* **LinkedIn（`https://www.linkedin.com/in/sicheng-lai/`）全模块焕新完成**：
  * 公开 URL slug 已精简为 `sicheng-lai`（无副语言页）；`Headline` 精简为 `M.Sc. @ HKUST | B.Eng. @ CUHK-Shenzhen`；`About` 已同步导师与最新履历；`Featured` 3 张精选卡片（含 `Personal Website` 与 `SimulCost` 自定义高清缩略图）均正常渲染无缺图；`Experience`（腾讯实习 + 4 段已封口历史科研/助教经历）、`Education`（HKUST + CUHK-Shenzhen 附荣誉 + UCSD 交换）、`Publications`、`Honors & Awards` 与 8 项宏观 `Skills` 已全量对齐。
* **`profile-audit` 技能与脚本升级及全量验收**：
  * `/Users/leo/Desktop/Skills/skills/profile-audit` 已纳入 `README.md` 裸链接粘连校验、社交链接格式校验、软 404 错误页拦截、`linkedin.com` / `scholar.google.com` 反爬分级 `WARN`、Google Scholar & LinkedIn 跨端审查同步规程及共同一作顺位豁免约定；实测 `audit_profile.py --build` **PASS**。

## 有效边界与约定

* 修改双语简历前先阅读 `resume/AGENTS.md`；每次更新简历或网站内容后，运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build` 执行全量自检；调用 `/profile-audit` 时按技能规程执行本地 + 外部双端四端巡检。
* **共同一作顺位跨端豁免约定**（已固化入 `resume/AGENTS.md` 与 `profile-audit/SKILL.md`）：《Both Text and Images Leaked!》（EMNLP 2025 Findings）在 **Google Scholar 与 LinkedIn** 保持官方出版印刷顺位（`Dingjie Song, Sicheng Lai, ...`）；在**本地双语简历与个人主页**保留本人置前并标 `†`（`Sicheng Lai†, Dingjie Song†, ...`），审查不视为冲突。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

* 暂无未结项待办（下次新增论文、科研或职业节点时调用 `/profile-audit` 即可触发四端例行核查）。

## 关键入口

* 简历源码与写作规范：`resume/cv.tex`、`resume/cv-zh.tex`、`resume/AGENTS.md`（构建：`npm run build:cv`）
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 网站数据与页面：`src/data/profile.ts`、`src/components/Sidebar.astro`、`src/data/content.ts`、`src/pages/index.astro`
