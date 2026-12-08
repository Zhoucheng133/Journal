---
title: Flexbox layout
order: 5
legacy: /dev/css/5_flex布局
sourceHash: eb872a41e323f8c4262e4f3097a3e0f13a8bdd5a8053fe81b5e9999ccaafd45f
---

## A horizontal row

In a left-to-right document, the children of this flex container appear in a single row, starting on the left.

```css
.box{
  display: flex;
}
```

### Horizontal and vertical alignment

- Align the items to the left.

  ```css
  /** 默认情况就是左对齐的 */
  .box{
    display: flex;
    justify-content: flex-start;
  }
  ```

- Align the items to the right.

  ```css
  .box{
    display: flex;
    justify-content: flex-end;
  }
  ```

- Center the items horizontally.

  ```css
  .box{
    display: flex;
    justify-content: center;
  }
  ```

- Align the items at the top.

  ```css
  /** 默认情况就是上对齐的 */
  .box{
    display: flex;
    align-items: flex-start;
  }
  ```

- Center the items vertically.

  ```css
  .box{
    display: flex;
    align-items: center;
  }
  ```

- Align the items at the bottom.

  ```css
  .box{
    display: flex;
    align-items: flex-end;
  }
  ```

## A vertical column

Set `flex-direction` to `column` to stack the items vertically.

```css
.box{
  display: flex;
  flex-direction: column;
}
```

### Aligning a column

With a vertical main axis, `justify-content` controls vertical alignment and `align-items` controls horizontal alignment. This example centers the items horizontally and places them at the bottom.

```css
.box{
  display: flex;
  flex-direction: column;
  align-items: center;        /** 水平居中 */
  justify-content: flex-end;  /** 垂直居于下 */
}
```

## Align individual items

Use `align-self` when a particular item needs its own alignment. The second item sits in the middle of the row's height, and the third sits at the bottom.

```html
<div class="box">
  <div class="item item1">1</div>
  <div class="item item2">2</div>
  <div class="item item3">3</div>
</div>
```

```css
.item2{
  align-self: center;     /** item2垂直居中对齐 */
}
.item3{
  align-self: flex-end;   /** item3垂直居下对齐 */
}
.item{
  padding: 5px;
}
.box{
  display: flex;
  height: 200px;
  width: 500px;
}
```

## Share the available space

Flex items can grow in proportion to each other along the main axis.

```html
<div class="box">
  <div class="item item1">1</div>
  <div class="item item2">2</div>
  <div class="item item3">3</div>
</div>
```

The main axis runs horizontally for a row and vertically for a column.

```css
.item1{
  flex: 1;  /** item1元素在主轴占据的比例为1 */
}
.item2{
  flex: 2;  /** item1元素在主轴占据的比例为2 */
}
.item3{
  flex: 1;  /** item1元素在主轴占据的比例为1 */
}
.box{
  display: flex;
}
```

The growth factors here are 1, 2, and 1. The first and third items each take a quarter of the box's width, and the middle item takes half.

By default, items have a growth factor of zero. If only one item is assigned a positive growth factor, it can take all the remaining space on the main axis.
