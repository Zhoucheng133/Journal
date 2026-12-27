# Journal

## 本地内容管理

使用项目要求的 Node.js 版本（≥ 22.23.4），运行 `bun install` 和 `bun run dev`。打开 [本地后台](http://localhost:4321/admin/)。如果开发服务使用其他端口，在对应地址后加 `/admin/`。

- **开发项目** 支持搜索、筛选、排序和增删改，可填写双语描述、平台、语言、子组件、商店链接和 Vibe Coding 标记。前台按分类展示，排列位置决定分类内的相对顺序。
- **游记** 管理目的地、国家或地区、每日行程及封面。路径应对应 `content/{zh,en}/travel/<目的地>/<行程>.md` 或 `.mdx`。前台根据文章生成页面，按文章的 `order` 排列行程。后台不会创建、移动或删除正文与图片。
- **首页推荐** 从已有行程中选择链接，单独设置封面、中英文标题、地点及图片说明。删除被推荐的行程前，请先更换推荐。

项目图标和游记照片分别放在 `public/apps/` 和 `public/content/travel/`，刷新后台即可选择。站内图片路径从 `/` 开始，省略 `public`。

保存会直接更新 [src/data/journal.sqlite](src/data/journal.sqlite)。发布内容时请将这个文件一并提交到 Git。数据库是二进制文件，建议避免不同分支同时编辑。站点、文档目录和社交链接仍在 `src/data/` 的 JSON 文件中。

后台只接受本机开发服务的请求。`bun run build` 在构建时读取 SQLite，`dist/` 不包含数据库、后台或写入接口。运行 `node --test scripts/admin/database.test.mjs` 可以在临时数据库上验证读写、冲突处理和访问限制。
