# Personal Website & Bilingual LaTeX Resumes (`sichenglai.com`)

统一维护个人主页（Astro 5 + Tailwind CSS v4，自动部署至 [sichenglai.com](https://sichenglai.com/)）与中英文双版 LaTeX 简历源码，修改简历自动同步输出至站点 `public/` 静态目录。

## 目录与入口

| 路径 | 作用 |
| :--- | :--- |
| `resume/cv.tex` | 英文简历源码（`pdflatex` 编译，自动输出至 `public/cv.pdf`） |
| `resume/cv-zh.tex` | 中文简历源码（`xelatex` 编译，自动输出至 `public/cv-zh.pdf`） |
| `public/cv.pdf` | 网站线上英文简历（[sichenglai.com/cv.pdf](https://sichenglai.com/cv.pdf)） |
| `public/cv-zh.pdf` | 网站线上中文简历（[sichenglai.com/cv-zh.pdf](https://sichenglai.com/cv-zh.pdf)） |
| `src/` | Astro 个人网站源码（组件、布局、样式与数据） |
| `.github/workflows/deploy.yml` | Push `main` 后自动构建并发布 GitHub Pages |

## 日常更新流

### 1. 修改简历并同步网站 PDF
* **VS Code 实时编译**：打开 `resume/cv.tex` 或 `resume/cv-zh.tex`，按 `Cmd + Option + V` 分屏预览；保存时 `LaTeX Workshop` 会直接将最新 PDF 输出至 `public/cv.pdf` 或 `public/cv-zh.pdf` 并清理临时文件。
* **命令行一键编译双版简历**：
  ```bash
  npm run build:cv
  ```

### 2. 本地预览与全量自检
```bash
npm install
npm run dev      # 本地热更新预览 http://localhost:4321
npm run build    # 生产构建校验
python3 .agents/skills/profile-audit/scripts/audit_profile.py --build
```

### 3. 发布上线
```bash
git add -A && git commit -m "update cv and site" && git push
```
Push 至 `main` 分支后，GitHub Actions 会在约 30 秒内完成构建并同步更新 [https://sichenglai.com/](https://sichenglai.com/)。
