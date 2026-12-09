---
title: "Centering Elements"
titleEn: "Centering elements"
order: 7
hash: 82c38de013f79638dcb3793f3438d155b8ad2d26c22577d3cb5b014464c1ddde
---

## Centering Elements on the Page

```css
.content{
  width: 100px;
  height: 100px;
  background-color: blue;
}
body{
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
```

### Horizontal Centering

```css
margin: 0 auto;
```


For `fixed` or `absolute` layouts, you can write it like this:

```css
left: 50%;
transform: translateX(-50%);
```

### Vertical Centering

Generally, this is achieved using a `flex` layout.

For `fixed` or `absolute` layouts, you can write it like this:

```css
top: 50%;
transform: translateY(-50%);
```