---
title: Common CSS syntax
order: 1
legacy: /dev/css/1_常用语法
sourceHash: 497b61182436465508465538e88d920a6b2be3dead03bcd712c6e938e5a29e59
---

## A sand glass effect.

For upper layers of elements:

```css
backdrop-filter: blur(15px);
```

The degree of ambiguity that can be found`blur`Refill the arguments behind

## Element Cut

Use`clip-path`Properties achieved, specific[Click here to see](https://developer.mozilla.org/zh-CN/docs/Web/CSS/clip-path)

> [!warning]
> Do Not Use`clip`Properties, Discard Properties

For rectangulation:

```css
clip-path: inset(100px 50px);
```

Remarks: Support`transition`Properties for animated transformation

## flex layout

### Horizontal Layout

- Centre Horizontally

  ```css
  justify-content: center
  ```

- Centre Vertically

  ``` css
  align-items: center
  ```

### Vertical Layout

Toggle Layout

``` css
flex-direction: column;
```

Vertical and Horizontal Centred Codes with`横向布局`On the contrary

## Response Design

For example, to achieve such functions:  
`导航栏`The default is shown as a horizontal display (Flex lateral layout), if the window is less than 600 pixels in width vertically

This can be achieved by the following code:

```css
/* 导航栏的默认样式*/
.navbar {
  float: left;
  font-size: 16px;
  color: white;
  text-align: center;
  padding: 14px 16px;
}

/* 当窗口小于等于 600 像素时，改变导航栏的样式 */
@media screen and (max-width: 600px) {
  .navbar {
    float: none;
    display: block;
    text-align: left;
  }
}
```

Details about the response layout,[Click here to see](https://developer.mozilla.org/zh-CN/docs/Learn/CSS/CSS_layout/Responsive_Design)

## Percentage - Pixels

If the percentage is to be reduced by pixels, the following demonstration will be made:**Wrong.**

```css
.box{
  height: 100% - 30px
}
```

Correct treatment:

```css
.box{
  height: calc(100% - 30px)
}
```
> [!note]
> There are spaces on both sides of the minus sign.

## Extra text ellipsis

Outside.`container`：

```css
.container{
  /* 需要固定宽度 */
  width: 100px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```
