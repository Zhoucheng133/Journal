---
title: "Center"
order: 7
hash: ca76021b24526b74445e26539afeb11be3ae87c308d305f83e52b93eadc70ccb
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

Generally, this is achieved using the `flex` layout.

For `fixed` or `absolute` layouts, you can write it like this:

```css
top: 50%;
transform: translateY(-50%);
```