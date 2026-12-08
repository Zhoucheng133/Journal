---
title: "Common Syntax"
titleEn: "Common CSS syntax"
order: 1
legacy: "/dev/css/1_常用语法"
hash: 497b61182436465508465538e88d920a6b2be3dead03bcd712c6e938e5a29e59
---

## Frosted Glass Effect

For elements in the upper layer:

```css
backdrop-filter: blur(15px);
```


The level of blur can be adjusted by modifying the parameter following `blur`.

## Element Clipping

Implemented using the `clip-path` property. For details, [click here](https://developer.mozilla.org/zh-CN/docs/Web/CSS/clip-path).

> [!warning]
> Do not use the `clip` property; it is deprecated.

For rectangular clipping:

```css
clip-path: inset(100px 50px);
```


Note: ✅ Supports the `transition` property for animated transformations.

## Flex Layout

### Horizontal Layout

- Horizontally centered

  ```css
  justify-content: center
  ```


- Vertically centered

  ``` css
  align-items: center
  ```

### Vertical Layout

Switch layout mode

``` css
flex-direction: column;
```


Vertically and horizontally centered code is the opposite of `Horizontal Layout`.

## Responsive Design

For example, to implement a feature like this:  
The `navigation bar` should display horizontally by default (using a Flex horizontal layout), and switch to a vertical layout when the window width is less than 600 pixels.

This can be achieved with the following code:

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


For more details on responsive layouts, [click here](https://developer.mozilla.org/zh-CN/docs/Learn/CSS/CSS_layout/Responsive_Design).

## Percentages – Pixels

To implement percentage minus pixels, the following example is **incorrect**:

```css
.box{
  height: 100% - 30px
}
```


Correct handling:

```css
.box{
  height: calc(100% - 30px)
}
```

> [!note]
> There are spaces on both sides of the minus sign

## Extra Text Ellipsis

The outer `container`:

```css
.container{
  /* 需要固定宽度 */
  width: 100px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```