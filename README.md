# 简历自检 10 大坑（Vercel 部署版）

Next.js 14 + App Router + Tailwind。用户为每项 1–10 分打分，自动计算总分、健康度区间、最低 3 项与可复制私信话术。界面为**深蓝 + 金色**海报风格（`poster-bg`、卡片金边、底部深蓝 CTA 区），与小红书诊断卡物料一致。

## 本地运行

```bash
cd resume-diagnosis-vercel
npm install
npm run dev
```

浏览器打开 <http://localhost:3000>。

## 修改文案

编辑 `src/data/pitfalls.ts`：每条包含标题、坑描述、修复提示。

## 部署到 Vercel

1. 将本目录推送到 GitHub（或 GitLab / Bitbucket）。
2. 打开 [Vercel](https://vercel.com)，Import 该仓库。
3. Framework Preset 选 **Next.js**，Root Directory 指向本文件夹（若在 monorepo 子目录则填子路径）。
4. Deploy。完成后得到 `https://你的项目.vercel.app` 链接，可贴到小红书简介或置顶评论。

也可使用 Vercel CLI：

```bash
npm i -g vercel
cd resume-diagnosis-vercel
vercel
```

首次按提示登录；生产环境执行 `vercel --prod`。

## 评分规则说明

- 每项 1–10 分，**分数越高表示该项做得越好**。
- 总分 = 十项之和，满分 100。
- 区间：≥80 较健康；55–79 有提升空间；&lt;55 建议重点重构（可在 `src/app/page.tsx` 的 `bandForScore` 中调整）。
