---
title: "Dark mode"
titleEn: "Dark mode"
order: 5
legacy: "/dev/css/6_Dark mode"
hash: f5a449e43059e7264d806451b6b3506509f21e08ff72f4a5e4f95b66d24f84bc
---

## Automatic Dark Mode Detection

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

## TailwindCSS

Note: The usage below applies to TailwindCSS v4.

### Automatic Dark Mode

To enable automatic switching based on the system's dark mode, use the following in your global CSS:

```css
@custom-variant dark (@media (prefers-color-scheme: dark));
```


Using the class below will switch to the `dark:` theme.

For example, this style specifies that in dark mode, the outer `div` has a black background color and the `p` text is white.

```html
<div class="dark:bg-black">
  <p class="dark:text-white">Hello</p>
</div>
```

### Manual Switching

If you need to manually switch to dark mode, you can use the root element to distinguish dark mode in your global CSS:

```css
@custom-variant dark (&:where(.dark, .dark *));
```


This means that if an element has the `.dark` class, or all descendant elements of this class, they will apply dark mode.  
The `.dark` class here can be customized.

> [!warning]
> Note: If you use TailwindCSS to control dark mode, the responsive layout `@media (prefers-color-scheme: dark)` will still follow the system's dark mode setting.  
> If you need to apply styles based on TailwindCSS, you can do so like this: `.dark .xxx{}`

### Manual Listening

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