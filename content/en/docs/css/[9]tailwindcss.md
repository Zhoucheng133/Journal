---
title: "Tailwind CSS"
order: 9
hash: b7b7edb1c3f190f7770a9362d1598348fde11be7b631def5d65fd752002f11b1
---

## Installing Tailwind CSS

To install it in a project created with Vite, use this command:

```bash
npm install tailwindcss @tailwindcss/vite

Or use yarn or bun:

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


Reference the `css` file in your `main.js` or `main.ts`:

```css
/** 写在开头 */
@import "tailwindcss";
```


You can use the following element to test whether Tailwind CSS has been installed correctly:

```html
<h1 class="text-3xl font-bold underline">
  Hello world!
</h1>
```


If installed correctly, a title text with an underline should appear on the page.

## Usage

### Flex Layout

- `flex-row`: horizontal arrangement
- `flex-col`: vertical arrangement
- `justify-start`: align to the start of the main axis
- `justify-center`: center along the main axis
- `justify-between`: align items between the start and end of the main axis
- `justify-end`: align to the end of the main axis
- `items-start`: align to the start of the cross axis
- `items-center`: center along the cross axis
- `items-end`: align to the end of the cross axis
- `flex-wrap`: allow items to wrap to a new line
- `flex-1`: take up remaining space
- `gap-4`: spacing between child elements

### Length

The **default spacing** unit in Tailwind CSS is **4px**.

For example: `w-1` = `w-[0.25rem]` = `w-[4px]`.

- `w-full`: width 100%
- `w-1/2`: width 50%
- `w-1`: width of 4px
- `w-screen`: viewport width (`100vw`)
- `w-[300px]`: width of 300px

Where:
- `w-1`: width
- `h-1`: height
- `p-1`: padding
- `px-1`: padding-left & padding-right
- `py-1`: padding-top & padding-bottom
- `m-1`: margin
- `mt-1`: margin-top
- `mb-1`: margin-bottom