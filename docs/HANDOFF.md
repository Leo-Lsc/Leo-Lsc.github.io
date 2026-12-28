# HANDOFF

**最后确认日期**：2026-12-28

## 当前目标

在单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）统一维护中英文 LaTeX 简历与个人主页，保持事实准确、排版达 Apple / 一线科技大厂水准，并通过自动化审查脚本持续护航。

## 已确认状态（2026-12-28 实测核验）

* **仓库整合与规范挂载**：已将 `Leo-Lsc.github.io` 迁入 `/Users/leo/Desktop/Resume` 并执行 `agent-kit attach`，已挂载含新增 `profile-audit` 在内的全部本地 Skills（自动写入 `.git/info/exclude`）。
* **Apple 极简风 & 一线大厂标准双语简历**：
  * **学位与毕业时间核实**：HKUST 大数据科技确认为 `理学硕士` / `M.Sc.`，起止时间为 **`2026.09 -- 2028.01`**（`Sep. 2026 -- Jan. 2028`）；CUHK-Shenzhen 确认为 `计算机科学与技术 工学学士` / `B.Eng. in Computer Science and Engineering`（`2022.09 -- 2026.07`）。
  * `resume/cv.tex`（`pdflatex` $\rightarrow$ `public/cv.pdf`）与 `resume/cv-zh.tex`（`xelatex` $\rightarrow$ `public/cv-zh.pdf`）。
  * 中文简历顶部姓名已确认为 **`赖思丞`**（不附英文名），全局采用 macOS 原生 **`PingFang SC`（苹方 Regular + Semibold）+ `Helvetica Neue`** 无衬线混排。
  * 双版统一升级为深灰黑墨色 `#1D1D1F` + 次级灰 `#52525B` + `0.5pt` `#D4D4D8` 细分割线 + 克制深蓝外链 `#0055B3`（摒弃原模板高饱和 `blue!70`）；`Publications` 重构为“左对齐标题 + 右对齐顶会标签（`ICML 2026` / `EMNLP 2025 Findings`）+ 突出本人署名的灰阶作者行 + 完整 `arXiv / Code / Dataset / Website` 链接”；底部预留注释态 `Internships` 与 `Technical Skills` 骨架。
* **全量事实核查与个人主页内容同步**：
  * **合作者与教师状态（联网实测核验）**：
    * `Yadi Cao`（`eydcao.github.io`）：已入职 University of Central Florida 任计算机系助理教授，`About` 与 `Updates` 已由 `Dr.` 更新为 **`Prof. Yadi Cao`**，论文作者标 `Yadi Cao†`。
    * `Dingjie Song`（`bbsngg.github.io`）：现为 Lehigh University 在读博士生，已修正移除 `About` 中误标的 `Dr.`。
    * `Prof. Benyou Wang`：外链由弃用跳转壳 `wabyking.github.io/old.html` 更新为直达主页 `https://wabyking.github.io/`。
    * `Prof. Tianshi Chen`（陈天石，`sds.cuhk.edu.cn/en/teacher/265`）：实测仍在港中深数据科学学院任全职教授，链接与信息均有效。
  * **论文与动态细节**：`SimulCost` 的 `TL;DR` 已按 ICML 2026 终版修正为 `13 physics simulators`（原为旧版 `12`）；`Updates` 按要求精简为纯计算机/科研节点（`2026.05` ICML 2026、`2025.08` EMNLP 2025 Findings、`2025.06` ICML 2025 DIG-BUGs Oral、`2025.03` UCSD RA），不与 `Education` 重复；`Fun Facts` 新增 Valorant 英雄 **`Yoru`**（夜露）。
* **自动化审查 Skill（`profile-audit`）**：已在 `/Users/leo/Desktop/Skills/skills/profile-audit` 建立规范与一键脚本 `scripts/audit_profile.py`，自动校验双端编译、单页约束、占位词泄漏、跨源一致性及全量外链死链/重定向壳。

## 有效边界与约定

* 每次更新简历或网站内容后，运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build` 执行全量自检。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

1. **后续补充新实习与技能栈**：入职新实习后，取消 `resume/cv.tex` 与 `resume/cv-zh.tex` 中 `Internships`（及按需开启 `Technical Skills`）注释填入内容，并在 `updates` 追加一行入职月份后 `git push`。

## 关键入口

* 简历源码：`resume/cv.tex`、`resume/cv-zh.tex`（构建：`npm run build:cv`）
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 网站数据与页面：`src/data/content.ts`、`src/data/profile.ts`、`src/pages/index.astro`
