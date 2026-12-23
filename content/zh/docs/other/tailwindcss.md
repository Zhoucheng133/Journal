---
title: "Tailwind CSS"
order: 10
---

## 安装Tailwind CSS

在使用vite创建的项目中使用这样的命令安装

```bash
npm install tailwindcss @tailwindcss/vite
# 或者使用yarn, bun:
# yarn add tailwindcss @tailwindcss/vite
# bun add tailwindcss @tailwindcss/vite
```

在`vite.config.ts`中配置

```ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    vue(),  // 这里也可能是react()或者其他框架，保留
    tailwindcss(),
  ],
})
```

在`main.js`或者`main.ts`中引用的`css`中引用：

```css
/** 写在开头 */
@import "tailwindcss";
```

可以使用下面的这个元素来测试Tailwind CSS是否正确安装

```html
<h1 class="text-3xl font-bold underline">
  Hello world!
</h1>
```

如果正确安装，页面上应该会出现一个有下划线的标题文本

## 用法

### Flex 布局

- `flex-row` 水平排列
- `flex-col` 垂直排列
- `justify-start` 主轴起点对齐
- `justify-center` 主轴居中
- `justify-between` 两端对齐
- `justify-end` 主轴末尾对齐
- `items-start` 交叉轴起点对齐
- `items-center` 交叉轴居中
- `items-end` 交叉轴末尾对齐
- `flex-wrap` 允许换行
- `flex-1` 占据剩余空间
- `gap-4` 子元素间距

### 长度

Tailwind CSS **默认间距**单位是 **4px**

例如：`w-1` = `w-[0.25rem]` = `w-[4px]`

- `w-full` 宽度 100%
- `w-1/2` 宽度 50%
- `w-1` 宽度为4px
- `w-screen` 视口宽度 (`100vw`)
- `w-[300px]` 宽度为300px

其中
- `w-1` width
- `h-1` height
- `p-1` padding
- `px-1` padding-left & padding-right
- `py-1` padding-top & padding-bottom
- `m-1` margin
- `mt-1` margin-top
- `mb-1` margin-bottom