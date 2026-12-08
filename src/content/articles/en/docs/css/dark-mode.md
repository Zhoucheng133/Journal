---
title: Dark mode
order: 5
legacy: /dev/css/6_深色模式
sourceHash: f5a449e43059e7264d806451b6b3506509f21e08ff72f4a5e4f95b66d24f84bc
---

## Follow the system setting

Start with the light theme's foreground and background colors. When the visitor's system requests dark mode, the media query overrides both colors.

```css
/* 默认样式（通常是浅色） */
body {
  background-color: white;
  color: black;
}

/* 当系统开启深色模式时，自动覆盖上面的样式 */
@media (prefers-color-scheme: dark) {
  body {
    background-color: #121212;
    color: white;
  }
}
```

## Tailwind CSS

These examples use Tailwind CSS v4.

### Switch automatically

In the global stylesheet, tie the `dark` variant to the system's color scheme.

```css
@custom-variant dark (@media (prefers-color-scheme: dark));
```

Then use the `dark:` prefix on an individual utility. Here, dark mode gives the outer `div` a black background and the paragraph white text.

```html
<div class="dark:bg-black">
  <p class="dark:text-white">Hello</p>
</div>
```

### Add a manual switch

For a user-controlled theme, configure the `dark` variant to match a class on the root element.

```css
@custom-variant dark (&:where(.dark, .dark *));
```

An element with the `dark` class and all its descendants can now use dark-mode utilities. You can choose a different class name by changing the selector.

> A standalone `@media (prefers-color-scheme: dark)` rule still follows the system setting. To make custom CSS follow the manual switch, use a selector such as `.dark .xxx`.

### Listen for system changes

This Vue example reads the saved preference before applying the system setting. It also removes the media-query listener when the component unmounts. In React, the equivalent cleanup belongs in the function returned by `useEffect`.

```ts
const updateDark = (dark: boolean) => {
  const localDark = localStorage.getItem('localDark');
  const html = document.documentElement;

  // 通知TailwindCSS深色模式切换
  if(localDark == "true"){
    html.classList.add('dark');
    return;
  }else if(localDark == "false"){
    html.classList.remove('dark');
    return;
  }
  if(dark){
    html.classList.add('dark');
  }else{
    html.classList.remove('dark');
  }
}

const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
const darkListener = (e: MediaQueryListEvent) => updateDark(e.matches)

// 根据使用的框架，这里是Vue
// 如果是React，应该使用useEffect(()=>{}, [])
onMounted(()=>{
  updateDark(darkModeMediaQuery.matches);
  darkModeMediaQuery.addEventListener('change', darkListener);
})

// 如果是React，使用useEffect中的 return ()=>{}
onUnmounted(()=>{
  darkModeMediaQuery.removeEventListener('change', darkListener);
})
```
