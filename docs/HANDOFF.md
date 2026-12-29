# HANDOFF

**最后确认日期**：2026-12-29

## 当前目标

在单一仓库 `/Users/leo/Desktop/Resume`（远端：`https://github.com/Leo-Lsc/Leo-Lsc.github.io.git`，线上域名：`https://sichenglai.com`）统一维护中英文 LaTeX 简历与个人主页，保持事实准确、排版达 Apple / 一线科技大厂水准，并通过自动化审查脚本持续护航。

## 已确认状态（2026-12-29 实测核验）

* **仓库整合与规范挂载**：已将 `Leo-Lsc.github.io` 迁入 `/Users/leo/Desktop/Resume` 并执行 `agent-kit attach`，已挂载含 `profile-audit` 在内的全部本地 Skills（自动写入 `.git/info/exclude`）。
* **Apple 极简风 & 一线大厂标准双语简历**：
  * **学位与毕业时间核实**：HKUST 大数据科技确认为 `理学硕士` / `M.Sc.`，起止时间为 **`2026.09 -- 2028.01`**（`Sep. 2026 -- Jan. 2028`）；CUHK-Shenzhen 确认为 `计算机科学与技术 工学学士` / `B.Eng. in Computer Science and Engineering`（`2022.09 -- 2026.07`）。
  * **腾讯实习经历正式合入（2026.06 -- 2026.12）**：已在 `resume/cv-zh.tex` 与 `resume/cv.tex` 正式补充腾讯 `CSIG: 优图实验室 & ima` 算法研究员实习经历（极简前缀：`数据管线 CDE`、`标注体系重构`、`GRPO`、`4.1.0 上线与解析优化`、`解析路由 RSI`）；双版编译输出 `public/cv-zh.pdf` 与 `public/cv.pdf` 均严格保持 **1 页**、零排版警告。
  * **中文排版升级与专属规范沉淀**：`resume/cv-zh.tex` 显式按 PostScript 名称绑定国标简体 **`PingFangSC-Regular` + `PingFangSC-Semibold`**（开启简体语言特性，杜绝回退香港异体字形 `PingFang HK`），西文配 `Helvetica Neue`（`Scale=0.95`，粗体配 `HelveticaNeue-Medium`），正文移除全局 `\raggedright` 实现**两端对齐（Justified）**与开明式标点挤压（`punct=kaiming`）；双语简历写作与排版规范已沉淀至 `resume/AGENTS.md`。
  * 双版统一深灰黑墨色 `#1D1D1F` + 次级灰 `#52525B` + `0.5pt` `#D4D4D8` 细分割线 + 深蓝外链 `#0055B3`。
* **全量事实核查与个人主页内容同步**：
  * **合作者与教师状态（联网实测核验）**：`Prof. Yadi Cao`（University of Central Florida 助理教授）、`Dingjie Song`（Lehigh University 在读博士生）、`Prof. Benyou Wang`（`https://wabyking.github.io/`）、`Prof. Tianshi Chen`（CUHK-Shenzhen 全职教授）头衔与外链均有效。
  * **论文与动态细节**：`SimulCost` 的 `TL;DR` 对应 ICML 2026 终版 `13 physics simulators`；顶栏保持 `Publications`、正文标题设为 `Selected Publications`，`CV` 卡片精简为无冗余副标题与说明段的 `English (EN)` / `Chinese (ZH)` 双卡；`Updates` 已在顶部同步新增 `2026.06` 入职腾讯（`CSIG: YouTu Lab & ima`）节点，与 `2026.05` ICML 2026、`2025.08` EMNLP 2025 Findings、`2025.06` ICML 2025 DIG-BUGs Oral、`2025.03` UCSD RA 按时间倒序排列。
* **自动化审查与多视口验收（`profile-audit`）**：2026-12-29 实测 `audit_profile.py --build` **PASS**，并完成本地预览服务 `1280×900`（明/暗双主题）、`768×900`、`375×812` 三档视口真机校验（0 控制台报错，`/cv.pdf` 与 `/cv-zh.pdf` 均 `HTTP 200`）。

## 有效边界与约定

* 修改双语简历前先阅读 `resume/AGENTS.md`；每次更新简历或网站内容后，运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build` 执行全量自检。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

1. **常规维护**：后续有新论文接收、科研或工作履历变更时，按 `resume/AGENTS.md` 与 `profile-audit` 闭环同步更新双语简历与站点动态。

## 关键入口

* 简历源码与写作规范：`resume/cv.tex`、`resume/cv-zh.tex`、`resume/AGENTS.md`（构建：`npm run build:cv`）
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 网站数据与页面：`src/data/content.ts`、`src/data/profile.ts`、`src/pages/index.astro`
