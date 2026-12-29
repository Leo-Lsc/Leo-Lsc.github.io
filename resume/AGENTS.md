# AGENTS.md — 双语 LaTeX 简历撰写与排版规范

本规范专用于 `resume/` 目录下的中英文简历（`cv-zh.tex` 与 `cv.tex`），在根 `AGENTS.md` 基础上约束简历的叙事取舍、专业文风、指标口径与视觉排版。

## 1. 核心定位与内容取舍

* **面试钩子原则**：简历的作用是高效传递核心贡献与硬核产出以获取面试机会，而非替代面试 PPT 展开工程实现细节。每条经历按“核心痛点 $\rightarrow$ 凝练方法机制 $\rightarrow$ 量化大盘/业务收益 $\rightarrow$ 线上交付版本”闭环组织，删去细枝末节的参数、括号堆砌与不影响核心判断的附带工作。
* **极简项目前缀**：每条 `\resumeItem` 开头的加粗短标题控制在 1–4 个核心词（如 `数据管线 CDE`、`标注体系重构`、`GRPO`、`4.1.0 上线与解析优化`、`解析路由 RSI`），直指工作本质，不起冗长双标题。
* **组织层级无冗余**：公司名称已在主标题列出时，职位行不再重复公司名；事业群与所属团队采用 `父级 BG: 实验室 & 业务团队` 格式（如 `CSIG: 优图实验室 & ima`）。算力集群规模（如 `128 卡 H20`、`64 卡 H20`）仅在关键 SFT/基座训练处点明一次，不在后续阶段重复罗列。

## 2. 语言风格与去 AI 味准则

* **严禁生造压缩词与内部黑话**：禁止将代码内部概念直译为外部读者无法理解的生硬词组（如“生产对齐 NLL”“秩相关校正衰减”），禁止罗列外部无法辨识的内部数据集或工具代号（如 `6_8k`、`jiuxuewang`、`api-rsi`）。
* **遵循业内标准术语与双语习惯**：中文表达必须自然、地道、平实；业内通行英文缩写与专名（如 `SFT`、`GRPO`、`checkpoint`）保留英文原文，同一技术机制在全文须统一术语口径（如参数空间融合全文统一称“权重平均” / `weight averaging`，不与输出空间集成 `ensemble` 或 `Model Soup` 混用）；易产生歧义的中文简称必须写全（如写“高分辨率”而非易误读为高分数的“高分”，写“化学结构式、代码块与逻辑/数据图表”而非残缺简称“化学”）。
* **禁用空洞套话与破折号流程图腔**：中文严禁“赋能、抓手、深度参与、质的飞跃”及连续破折号串接多步流程（“A—B—C—D—E”）；英文严禁 `Spearheaded / Leveraged / Revolutionized / Cutting-edge` 等浮夸套话。

## 3. 实验指标、作者顺位与事实严谨性准则

* **共同一作顺位跨端豁免约定**：共同第一作者论文《Both Text and Images Leaked! A Systematic Analysis of Data Contamination in Multimodal LLM》（EMNLP 2025 Findings）在 **Google Scholar 与 LinkedIn** 保持官方出版印刷顺位（`Dingjie Song, Sicheng Lai, ...`）；在**本地中英文简历（`cv.tex` / `cv-zh.tex`）与个人主页（`index.astro`）**保留本人置前并显式标注共同一作符号 `†`（`Sicheng Lai†, Dingjie Song†, ...`）。跨端一致性审查中此项属于既定合规约定，不视为事实冲突。
* **优先汇报综合大盘指标**：面对多测试集场景，优先计算并展示整体综合指标（跨测试集平均 F1、样本页数加权综合得分或全类别 Macro-F1），仅在突出长尾或特定结构突破时点明具体类别。
* **单一语境口径纯粹，杜绝指标打架**：
  * 同一条目内避免混排多个名称相近的均分指标造成歧义（例如：数据回刷与 SFT 侧重跨测试集平均 F1 及对未改标关联子任务的外溢增益；强化学习侧重全类别 Macro-F1 与细粒度长尾标签提点；系统上线明确标注 `端到端（版面+识别）` 四大核心指标）。
  * 多任务模型须区分主任务与子任务名称（如“标题层级识别子任务”与“版面检测”），标注类别与折叠评测类别数不一致时不硬写冲突数字。
* **增量完整对称、零跨点拼凑**：凡表述“多项核心指标全面提升”，必须逐项完整列出具体数值与增量（`+X.XX~pp`），全文统一使用百分比格式；同一模型汇报的多项指标必须源自同一 checkpoint 与真实评测记录，严禁跨存点拼凑峰值或编造未实测数据。

## 4. 双语 LaTeX 排版与验收红线

* **严格单页与高充实度**：`public/cv-zh.pdf`（A4，`xelatex`）与 `public/cv.pdf`（Letter，`pdflatex`）必须严格控制在 **1 页**，版面填充度保持在 95%–98%（上下边距均衡对称），消除句末 1–3 字/词独占一行的孤行（orphan line）；数值与单位间使用不可断行空格（`+0.70~pp`）。
* **中文排版专项铁律**：
  * **显式锁定国标简体字形**：`cv-zh.tex` 须设置 `fontset=none` 并按 PostScript 名称显式绑定 `PingFangSC-Regular` 与 `BoldFont=PingFangSC-Semibold`（开启 `Script=CJK, Language=Chinese Simplified`），严禁回退香港异体字形或使用中文 `\textit`（防楷体回退）。
  * **中西文等高与字重均衡**：西文采用 `Helvetica Neue`（`Scale=0.95` 与汉字字面等高，粗体配 `HelveticaNeue-Medium` 与苹方 Semibold 字重协调对齐）。
  * **正文两端对齐与克制加粗**：中文正文禁用全局 `\raggedright`，保持两端对齐（Justified）并启用开明式标点挤压（`punct=kaiming`）；粗体仅用于条目前缀与关键结论指标，不连带涂黑普通连词与介词。
* **必跑自动化编译与全量巡检**：每次修改后必须执行 `npm run build:cv` 及 `python3 .agents/skills/profile-audit/scripts/audit_profile.py --build`，确保零 LaTeX `Overfull/Underfull \hbox` 警告、单页约束与跨文件一致性全部通过。
