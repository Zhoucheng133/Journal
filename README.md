# ZhouC.log

用 Astro 和 Tailwind CSS 构建的个人博客。开发文档按技术分类，游记按目的地归档，项目目录和赞助页收录在同一个站点。

## 本地开发

使用 Node.js 22.23.4 或更高版本和 Bun。

```sh
bun install
bun run astro dev --background
bun run astro dev status
bun run astro dev logs
bun run astro dev stop
```

运行 `bun run build` 生成可直接部署到静态托管服务的 `dist/`。运行 `bun run preview --background` 可以预览构建结果。

## 内容维护

- 中文原稿放在 `src/content/articles/zh/docs/<分类>/<文章>.md` 或 `src/content/articles/zh/travel/<目的地>/<文章>.md`。同目录的 `overview.md` 用于目的地介绍。文章前置字段支持 `title`、`titleEn`、`description` 和排序用的 `order`。
- 在 `src/lib/articles.ts` 维护分类的中英文显示名称。本地文章图片放在 `public/media/articles/`，在正文中从 `/media/articles/` 引用。
- 项目资料和商店链接位于 `src/data/projects.json`，图标位于 `public/apps/`。赞助页及收款码分别位于 `src/pages/[lang]/sponsor/` 和 `public/sponsor/`。
- `/` 根据浏览器语言进入 `/zh/` 或 `/en/`。手动选择的语言会保存到本地。旧版开发文档、游记和赞助链接也会跳转至对应内容。
- 搜索索引随构建更新，打开搜索时才加载当前语言的索引。按 Ctrl+K 或 ⌘K 打开，用方向键选择条目，Enter 跳转，Esc 关闭。

## 英文翻译

英文 Markdown 存放在 `src/content/articles/en/`，可直接校订。本站使用本地 Argos 中译英模型，保留代码块、图片地址和链接。修改中文后，`bun run build` 会翻译有变化的原稿并更新搜索索引。也可以单独运行 `bun run translate` 后审阅译文。源文摘要值用于判断变化，修改某篇中文原稿会重新生成该篇的英文文件。

当前工作区已准备好翻译模型。在新的开发机上，从项目根目录运行以下命令安装本地翻译环境。模型和 Python 依赖位于 Git 忽略的 `.translations/`。仅部署现有译文时，可直接用仓库中的英文 Markdown 构建。

```sh
mkdir -p .translations
python3 -m pip install --target .translations/python ctranslate2 sentencepiece PyYAML
curl -fL -o .translations/zh-en.argosmodel https://argos-net.com/v1/translate-zh_en-1_9.argosmodel
unzip -q .translations/zh-en.argosmodel -d .translations
bun run translate
```
