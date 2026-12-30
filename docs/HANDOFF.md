# HANDOFF

**最后确认日期**：2026-12-30

## 当前目标

维护个人网站、双语简历、学术资料和本地面试作品集。公开站点为 [sichenglai.com](https://sichenglai.com/)，由 [GitHub 仓库](https://github.com/Leo-Lsc/Leo-Lsc.github.io) 的 main 分支部署。

## 本地核验（2026-12-30）

* 中英文简历各一页，保留共同一作标识、STA2001 助教经历和两篇论文的正式出版链接。CDE 区分数据量、训练时间和按页加权得分，不从耗时推算算力。仅汇报与同一训练阶段对应的子任务增量。
* [SimulCost 正式版](https://proceedings.mlr.press/v306/cao26g.html) 的表 2、8 和 23 分别用于任务规模、配对实验和示例消融。主实验含 11 个求解器，EPOCH 的运行时间单独报告。早期版本与图 1 的任务总数不适用于主实验。
* [MM-Detect 正式版](https://aclanthology.org/2025.findings-emnlp.556/) 的作者顺序按各平台约定展示。回译与独立随机遮词都可能影响复现，应保留同一批扰动样本。
* 个人网站已检查桌面明暗主题、平板和手机布局。移动菜单收起时使用 inert，Tab 不再选中隐藏链接。页底 Misc 高亮、双语 PDF 响应和四个社交链接的点击区域均已检查。
* 本地作品集仅保留一个 PPTX。共 22 页，第 2 页为项目索引，第 3、7、11 页为项目总览。全部页面已渲染，111 个跳转的目标已与 Impress 载入结果核对。无演讲稿。
* 现有 PPTX 提供版式。运行 `python3 slides/build_deck.py` 只试建并校验。手动修改需先同步到源文件，`--force` 才会按源文件原子替换演示稿。`python3 slides/render_previews.py --refresh` 更新预览。构建依赖本机 Codex 运行时和 LaTeX，论文插图使用已核验的出版版本。

## 有效边界与约定

* 修改双语简历或私有面试 PPT 前先阅读 `resume/AGENTS.md`；`/slides/` 为本地私有目录，已写入 `.gitignore`，严禁公开或拷入 `public/`。
* 每次更新简历、网站或面向新岗位增量蒸馏 PPT 后运行 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`；显式调用 `/profile-audit` 时按五层体系执行全量审查；公开端定稿后按需显式调用 `/job-portal-sync` 同步下游招聘网站。
* **共同一作顺位跨端豁免约定**（已固化入 `resume/AGENTS.md` 与 `profile-audit/SKILL.md`）：《Both Text and Images Leaked!》在 **Google Scholar 与 LinkedIn** 保持官方出版印刷顺位（`Dingjie Song†, Sicheng Lai†, ...`，Scholar 不带符号）；在**本地双语简历与个人主页**保留本人置前并标 `†`（`Sicheng Lai†, Dingjie Song†, ...`）。
* 新增科研/实习节点时，在 `src/data/content.ts` 的 `updates` 数组顶部追加 `{ date: "YYYY.MM", html: "..." }`（仅填实习入职年月，不填离职年月与常规学位节点）。

## 待办事项

* Google Scholar 与 LinkedIn 本轮未完成在线复核。后续在有效会话下检查两篇论文和实习数据。

## 关键入口

* 简历源码与协同规范：`resume/cv.tex`、`resume/cv-zh.tex`、`resume/AGENTS.md`（构建：`npm run build:cv`）
* 本地私有面试作品集 PPT：`slides/Sicheng_Lai_Interview_Deck.pptx`、`slides/deck_spec.json`、`slides/extract_pdf_figures.py`、`slides/build_deck.mjs`、`slides/build_deck.py`、`slides/render_previews.py`
* 自动化全量自检：`python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`
* 招聘网站纯文本导出与附件暂存：`python3 .agents/skills/job-portal-sync/scripts/export_ats_payload.py --lang zh`
* 网站数据与组件：`src/data/profile.ts`、`src/components/Sidebar.astro`、`src/components/TopNav.astro`、`src/pages/index.astro`
