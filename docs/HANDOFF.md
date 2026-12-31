# HANDOFF

**最后确认日期**：2026-12-31

## 当前目标

维护个人网站、双语简历、公开学术档案与本地私有面试作品集。公开站点为 [sichenglai.com](https://sichenglai.com/)，由 [GitHub 仓库](https://github.com/Leo-Lsc/Leo-Lsc.github.io) 的 `main` 分支自动构建部署。

## 已确认状态（2026-12-31）

* **双语单页简历**（`public/cv.pdf`、`public/cv-zh.pdf`）：零编译告警、ATS 文本层无粘连，保留共同一作标识、`STA2001` 助教经历与两篇论文正式出版链接。CDE 区分数据量（`-50%`）、训练时间（`128×H20` `24h→11h`，`-54%`；`Qwen3.5-0.8B` `7h→4h`）与按页加权得分（`82.90%→83.60%`，`+0.70 pp`），不从耗时推算算力；标注重构仅汇报同一训练阶段子任务增量（`94.81%` `+5.52 pp`、`96.55%` `+0.21 pp`）。
* **论文口径**：[SimulCost 正式版](https://proceedings.mlr.press/v306/cao26g.html) 的表 2、8 和 23 分别对应任务规模、同题配对实验与上下文示例消融；主实验含 11 个解析成本求解器，第 12 个求解器 `EPOCH` 按实测运行时间单独报告（早期预印本与图 1 的旧任务数不适用于主实验）。[MM-Detect 正式版](https://aclanthology.org/2025.findings-emnlp.556/) 按各平台约定展示作者顺位，回译句与遮词位置须固定持久化以消除接口随机波动。
* **个人网站**：`SimulCost` 与 `MM-Detect` 卡片均已对齐正式出版链接（`PMLR` / `ACL Anthology`）与 `arXiv` 标签；桌面明暗双主题（`1280×900`）、平板（`768×900`）和移动端（`375×812`）真机实测零溢出、零控制台报错，收起态移动菜单启用 `inert` 且支持 `Escape` 关闭，页底 `Misc` 高亮、4 枚社交图标 `32×32` 热区及双语 PDF `HTTP 200` 响应均已验证。
* **本地私有作品集**（`slides/Sicheng_Lai_Interview_Deck.pptx`）：共 22 页，纯白底黑灰单色界面、统一物理字号 LaTeX 公式（`0.245` 缩放）与三线表；第 2 页为履历与项目索引（已统一为 `院长嘉许名单 · Dean’s List` 并消除助教行尾单字折行），第 3、7、11 页为项目总览，全部 22 页经 LibreOffice Impress 渲染核验，116 个页内跳转目标有效，零演讲稿备注。运行 `slides/.venv/bin/python slides/charts_gen.py` 生成 300 DPI 图板，`slides/.venv/bin/python slides/build_deck.py` 默认隔离试建（`--force` 原子替换正式 PPTX），`slides/.venv/bin/python slides/render_previews.py --refresh` 刷新全屏 PNG 预览。
* **外部公开端与下游网申（2026-12-31 在线同步回读）**：
  * **Google Scholar**：`SimulCost` 已补齐 PMLR v306 发表日期（`2026/9/29`）、卷号（`306`）、页码（`11206-11254`）与出版商（`PMLR`）；摘要框无手动编辑入口，待 Scholar 抓取 PMLR 页面后自动刷新。
  * **LinkedIn**：`About`、`Experience`（腾讯实习定稿指标、`weight averaging` 术语与 UCSD `12` 个仿真器口径）及 `Publications`（`SimulCost` 指向 PMLR 正式链接）已全量对齐回读。
  * **招聘网站**：字节跳动校招（`jobs.bytedance.com`）与腾讯校招（`join.qq.com`，保持右上角「处于求职状态」未勾选纯存档状态，本硕排名均为最高档 `前5%`，`970/1000` 字零截断）均已上传最新 `赖思丞_简历.pdf` 并同步定稿文本。

## 有效边界与约定

* 修改双语简历或私有面试 PPT 前先阅读 `resume/AGENTS.md`；`/slides/` 为本地私有目录，已写入 `.gitignore`，严禁公开或拷入 `public/`。
* 每次更新简历、网站或面向新岗位增量蒸馏 PPT 后运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`；显式调用 `/profile-audit` 时按五层体系执行全量审查；公开端定稿后按需显式调用 `/job-portal-sync` 同步下游招聘网站。
* **共同一作顺位跨端豁免约定**：《Both Text and Images Leaked!》在 **Google Scholar 与 LinkedIn** 保持官方出版印刷顺位（`Dingjie Song†, Sicheng Lai†, ...`，Scholar 不带符号）；在**本地双语简历与个人主页**保留本人置前并标 `†`（`Sicheng Lai†, Dingjie Song†, ...`）。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

* GitHub 仓库主页右侧 `About` 栏尚未配置简介与站点链接，下次在浏览器登录 GitHub 时可补填描述与 `https://sichenglai.com`。

## 关键入口

* 简历源码与协同规范：`resume/cv.tex`、`resume/cv-zh.tex`、`resume/AGENTS.md`（构建：`npm run build:cv`）
* 本地私有面试作品集 PPT：`slides/Sicheng_Lai_Interview_Deck.pptx`、`slides/deck_spec.json`、`slides/charts_gen.py`、`slides/extract_pdf_figures.py`、`slides/build_deck.mjs`、`slides/build_deck.py`、`slides/render_previews.py`
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 招聘网站纯文本导出与附件暂存：`python3 .agents/skills/job-portal-sync/scripts/export_ats_payload.py --lang zh`
* 网站数据与组件：`src/data/profile.ts`、`src/data/content.ts`、`src/components/Sidebar.astro`、`src/components/TopNav.astro`、`src/pages/index.astro`
