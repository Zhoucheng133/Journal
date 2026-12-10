---
title: "Flex Layout"
order: 5
hash: f6522607d04c7b8e5af2b642e2238c3b9094ebfa76262d995f434589dfd81541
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

- Centered vertically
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

Typically used when different alignment methods are applied within a single box.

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


Note that if `flex-direction: column` is not set, the default main axis is horizontal; otherwise, it is vertical.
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

Note that by default, `flex: 0` means the element is given only its minimum required space. If only one element has a `flex` parameter specified, regardless of its value, it will occupy as much remaining space along the main axis as possible.