---
title: "常用语法"
titleEn: "Common CSS syntax"
order: 1
legacy: "/dev/css/1_常用语法"
---

## 磨砂玻璃效果

对于上层的元素：

```css
backdrop-filter: blur(15px);
```

其中模糊程度可以在`blur`后面的参数重填写

## 元素裁切

使用`clip-path`属性来实现，具体[点击这里查看](https://developer.mozilla.org/zh-CN/docs/Web/CSS/clip-path)

> [!warning]
> 不要使用`clip`属性，弃用的属性

对于要矩形裁切：

```css
clip-path: inset(100px 50px);
```

备注：✅支持`transition`属性来进行动画变换

## flex布局

### 横向布局

- 水平居中

  ```css
  justify-content: center
  ```

- 垂直居中

  ``` css
  align-items: center
  ```

### 垂直布局

切换布局方式

``` css
flex-direction: column;
```

垂直居中和水平居中的代码与`横向布局`相反

## 响应式设计

譬如要实现这样的功能：  
`导航栏`的默认显示为水平显示(Flex横向布局)，如果窗口宽度小于600像素的时候垂直显示

可以通过以下代码实现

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

关于响应式布局的详细，[点击这里查看](https://developer.mozilla.org/zh-CN/docs/Learn/CSS/CSS_layout/Responsive_Design)

## 百分比 - 像素

若要实现百分比减去像素，以下的示范是**错误的**

```css
.box{
  height: 100% - 30px
}
```

正确的处理：

```css
.box{
  height: calc(100% - 30px)
}
```
> [!note]
> 减号两边都有空格

## 多余文本省略号

外层的`container`：

```css
.container{
  /* 需要固定宽度 */
  width: 100px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```
