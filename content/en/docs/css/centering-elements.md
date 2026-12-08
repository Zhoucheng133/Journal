---
title: "Centering elements"
titleEn: "Centering elements"
order: 7
legacy: "/dev/css/7_居中对齐"
hash: ffb70ebe0bda3dbbde0d37ab78e47e2c0d27da2f002d1d82e12fa0ad51f5d7de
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

Generally, this is achieved using `flex` layout.

For `fixed` or `absolute` layouts, you can write it like this:

```css
top: 50%;
transform: translateY(-50%);
```