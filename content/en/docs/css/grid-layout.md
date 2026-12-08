---
title: "Grid layout"
titleEn: "Grid layout"
order: 3
legacy: "/dev/css/3_grid布局"
hash: 768491c8b0647858c21c7f7cc6fa3b123c77b10e57a8b35c495fb8ad47a4bf92
---

## General Grid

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


Next, add `grid` properties:

- ~~`grid-gap`~~ (deprecated) or `gap`: The spacing between grid cells; defaults to 0.
- `grid-template-columns`: Specifies how many columns the horizontal direction should be divided into.
- `grid-template-rows`: Specifies how many rows the vertical direction should be divided into.

Note that `grid-template-columns` and `grid-template-rows` are not followed by numbers but by values similar to arrays*.

*For details, see [here](https://developer.mozilla.org/zh-CN/docs/Web/CSS/grid-template-columns). In summary, there are several valid syntaxes:

1. `30 px`: Using pixels
2. `auto`: Automatic width
3. `1 fr`: Division based on proportions (fixed length/width)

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

For inner `cells`, first determine their position based on the diagram above. For example, suppose I want a cell that spans 2 columns and 2 rows, located in the middle-bottom area of the grid.

This means the desired `cell` spans columns 2 to 4 (i.e., -3 to -1) and rows 2 to 4 (i.e., -4 to -2).

The corresponding code is:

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

Additional resource: For a Grid layout design tool (with equal spacing), [visit this Gitee page](https://gitee.com/Ryan-zhou/grid-layout-gui).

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