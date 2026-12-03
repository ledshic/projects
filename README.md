# ledshic · projects

[简中](https://ledshic.github.io/projects/) · [EN](https://ledshic.github.io/projects/en/) · [Spaces](https://ledshic.github.io/spaces/)

独立的 Astro 站点。使用 Node.js 24：`npm ci`、`npm run dev`；`npm run build` 生成静态站点。提交到 `main` 后通过 GitHub Actions 发布。

## 新增条目

在 `src/entries.ts` 的对应语言列表添加 `name` 和 `description`。可选 `status` 与 `links`（每个链接包含 `label`、`url`）。中英文可以独立更新，用数组顺序控制显示顺序。只在这里收录可以公开的信息。
