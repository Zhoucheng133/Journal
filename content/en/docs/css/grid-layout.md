---
title: "Grid Layout"
titleEn: "Grid layout"
order: 3
hash: 7a707414bb79319ef93a3feffb47aef6245a401ddd65ca204274f0b2ee4c0584
---

## General Grids

Imagine the outer `Container` as a grid divided into columns of length `x` and rows of width `y`. Content is then placed based on how many columns and rows it occupies, for example:

<img src="/content/dev/css/assets/grid1.webp" width="400px">

We divide the outer `Container` into a 7-column by 5-row grid. If we need content spanning 4 columns and 3 rows in the top-left corner, we should design it as follows:

- ### Outer Container

First, determine the size of the outer `Container` and set its `display` property to `grid`.

  ```css
  .container{
    /* width: ; */
    /* height: ; */
  
    display: grid;
  }
  ```


Next, add the following `grid` properties:

- ~~`grid-gap`~~ (deprecated) or `gap`: The spacing between grid cells; defaults to 0.
- `grid-template-columns`: Specifies how many columns should be created horizontally.
- `grid-template-rows`: Specifies how many rows should be created vertically.

Note that `grid-template-columns` and `grid-template-rows` are not followed by numbers but by values similar to arrays*.

*For details, see [here](https://developer.mozilla.org/zh-CN/docs/Web/CSS/grid-template-columns). In summary, there are several valid syntaxes:

1. `30 px`: Using pixels
2. `auto`: Automatic width
3. `1 fr`: Proportional division (fixed length/width)

This gives us the CSS for the `Container` structure:

  ```css
  .container{
    /* 如果需要宽度 width: ; */
    /* 如果需要高度 height: ; */
    /* 如果需要间隙 grid-gap: ; */
  
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    /* 当然也可以写成: grid-template-columns: 1fr 1fr 1fr ... 但是这样太麻烦了 */
    grid-template-rows: repeat(5, 1fr);
    /* 同理 */
  }
  ```


Using the code above creates a grid where all cells are **equal in size**.

The following code produces an empty grid without any content:

<img src="/content/dev/css/assets/grid2.webp" width="400px">

Now we can create `cells` within this grid.

- ### Inner Cells

For inner `cells`, first determine their position based on the diagram above. For example, suppose I want a cell that spans 2 columns and 2 rows, located in the middle-bottom of the grid.

This means the desired `cell` should span columns 2 to 4 (i.e., -3 to -1) and rows 2 to 4 (i.e., -4 to -2).

The corresponding code would be:

  ```css
  .cell{
    grid-row: 2/4;  
    /* 当然也可以写成grid-row: -3/-1 */
    grid-column: 2/4;
    /* 这里也可以写成grid-row: -4/-2 */
    /* background-color: red; */
  }
  ```


This gives us the cell with the desired position and size:

<img src="/content/dev/css/assets/grid3.webp" width="400px">

Bonus: For a Grid layout design tool (equal spacing), [jump to Gitee here](https://gitee.com/Ryan-zhou/grid-layout-gui).

## Designed as Separate Rows/Columns

This can be used as an alternative to `flex` layouts, for example, for separate rows:

<img src="/content/dev/css/assets/grid4.webp"  width="400px">

The corresponding code is as follows (`Container`):

  ```css
  .container{
    display: grid;
    /* 分为4列，其中分别占30px, 50px, 自动宽度, 20px */
    grid-template-columns: 30px 50px auto 20px;
    width: 400px;
    height: 100px;
  }
  ```