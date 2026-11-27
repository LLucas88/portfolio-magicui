# 个人主页修改与自动部署指南

本项目基于 [Magic UI Portfolio](https://github.com/magicuidesign/portfolio) 构建，已配置为 **GitHub 网页在线修改 + Cloudflare Pages / 腾讯云 EdgeOne Pages 自动部署** 工作流。

---

## 一、日常修改内容（最便捷，无需安装任何软件）

1. 在 GitHub 上打开本仓库中的 [`src/data/resume.tsx`](src/data/resume.tsx) 文件。
2. 点击文件右上角的 **铅笔图标（Edit this file）**。
3. 文件内已标注中文分区说明，直接修改引号 `""` 中的内容即可：
   - **基本信息**：`name`（姓名）、`description`（简介）、`summary`（关于我）、`avatarUrl`（头像路径）
   - **技能栈**：`skills`
   - **社交链接**：`contact.social`
   - **工作经历**：`work`
   - **教育经历**：`education`
   - **项目展示**：`projects`
   - **黑客松/竞赛经历**：`hackathons`（如不需要可改为 `hackathons: []`）
4. 修改完成后，点击右上角绿色的 **`Commit changes...`** 按钮提交保存。
5. 保存后，**Cloudflare Pages** 和 **腾讯云 EdgeOne Pages** 都会自动拉取 `main` 分支最新代码并重新构建，通常 **1~2 分钟** 后线上页面自动更新。

> 💡 **修改注意事项**：请保留原有的英文双引号 `""`、逗号 `,` 和括号 `[]` / `{}`，不要误删结构符号。

---

## 二、更换头像与项目图片

1. 在 GitHub 上打开仓库的 [`public/`](public/) 文件夹。
2. 点击右上角 **`Add file` -> `Upload files`**，将你的图片（例如 `avatar.png`、`project1.png`）拖入上传并 Commit。
3. 回到 `src/data/resume.tsx`，把对应字段改为 `"/avatar.png"` 或 `"/project1.png"` 即可。

---

## 三、写博客 / 管理文章

博客文章存放在 [`content/`](content/) 文件夹中，每篇文章是一个 `.mdx` 文件：

- **新增文章**：在 GitHub 打开 `content/` 目录 -> 点击 `Add file` -> `Create new file`，文件名以 `.mdx` 结尾（例如 `my-first-post.mdx`），开头按如下格式填写：

```mdx
---
title: "我的第一篇博客"
publishedAt: "2026-01-01"
summary: "一句话简介，会显示在博客列表与分享卡片中。"
---

这里开始写正文（支持标准 Markdown 语法）。
```

- **删除文章**：在 GitHub 打开 `content/` 下对应的 `.mdx` 文件 -> 点击右上角 `...` -> `Delete file` -> Commit 即可。

---

## 四、EdgeOne Pages 域名与国内访问说明

- **默认域名访问**：EdgeOne Pages 免费版会分配一个系统默认预览域名。**注意**：在中国大陆网络环境下，默认测试/预览链接通常有 **3 小时有效期限制**（超时需在控制台刷新获取，或在海外节点正常访问）。
- **长期稳定访问（推荐）**：如用于正式公开访问，建议在 EdgeOne Pages 控制台的「域名管理」中绑定**自定义域名**：
  - 若加速区域选择 **全球可用区（不含中国大陆）**：无需 ICP 备案。
  - 若加速区域选择 **中国大陆可用区 / 全球可用区（含中国大陆）**：域名需先完成工信部 ICP 备案，国内访客可获得极快的直连访问速度。
