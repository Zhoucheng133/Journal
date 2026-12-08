---
title: Centering elements
order: 7
legacy: /dev/css/7_居中对齐
sourceHash: ffb70ebe0bda3dbbde0d37ab78e47e2c0d27da2f002d1d82e12fa0ad51f5d7de
---

## Place elements in the middle of the page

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


### Centre Horizontally

```css
margin: 0 auto;
```

If so.`fixed`Or...`absolute`The layout can be written as follows:

```css
left: 50%;
transform: translateX(-50%);
```

### Centre Vertically

General use`flex`It's done in the layout.

If so.`fixed`Or...`absolute`The layout can be written as follows:

```css
top: 50%;
transform: translateY(-50%);
```
