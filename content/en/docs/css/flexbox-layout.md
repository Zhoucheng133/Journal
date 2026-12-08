---
title: "Flexbox layout"
titleEn: "Flexbox layout"
order: 5
legacy: "/dev/css/5_flex布局"
hash: eb872a41e323f8c4262e4f3097a3e0f13a8bdd5a8053fe81b5e9999ccaafd45f
---

## Horizontal Flex

The default layout is horizontal. The code below demonstrates a horizontal layout, where all content within the `box` class appears on a single line, ordered from left to right.

```css
.box{
  display: flex;
}
```

### Alignment Options

- Left-aligned horizontally
  ```css
  /** 默认情况就是左对齐的 */
  .box{
    display: flex;
    justify-content: flex-start;
  }
  ```

- Right-aligned horizontally
  ```css
  .box{
    display: flex;
    justify-content: flex-end;
  }
  ```

- Centered horizontally
  ```css
  .box{
    display: flex;
    justify-content: center;
  }
  ```

- Top-aligned vertically
  ```css
  /** 默认情况就是上对齐的 */
  .box{
    display: flex;
    align-items: flex-start;
  }
  ```

- Vertically centered
  ```css
  .box{
    display: flex;
    align-items: center;
  }
  ```

- Bottom-aligned vertically
  ```css
  .box{
    display: flex;
    align-items: flex-end;
  }
  ```

## Vertical Layout

You need to manually set `flex-direction` to `column`.

```css
.box{
  display: flex;
  flex-direction: column;
}
```

### Alignment

Sets the horizontal and vertical alignment, which is opposite to the default horizontal layout Flex, for example:

```css
.box{
  display: flex;
  flex-direction: column;
  align-items: center;        /** 水平居中 */
  justify-content: flex-end;  /** 垂直居于下 */
}
```

## Non-Perfect Alignment

Typically used when different alignment methods are employed within a single box.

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

## Flex Ratio

The flex ratio refers to the proportion of space occupied by an element in a Flex layout.

```html
<div class="box">
  <div class="item item1">1</div>
  <div class="item item2">2</div>
  <div class="item item3">3</div>
</div>
```


Note: If `flex-direction: column` is not set, the default main axis is horizontal; otherwise, it is vertical.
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


The code above produces an effect where `item1`, `item2`, and `item3` occupy `1/4`, `2/4`, and `1/4` of the box's width, respectively.

Note: By default, `flex: 0` means the element is given only its minimum required space. If only one element has a `flex` value specified, regardless of that value, it will occupy as much of the remaining space along the main axis as possible.