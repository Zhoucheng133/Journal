---
title: Grid layout
order: 3
legacy: /dev/css/3_grid布局
sourceHash: 146d186bbc3a88fe55d0542449902fd48d0a78cf750c68bdd1458303c105a8f7
---

## Building a grid

Think of the container as a set of rows and columns. Place each item by choosing its starting grid lines and how many tracks it spans. The diagram shows an item spanning four columns and three rows in the upper-left corner.

<img src="https://s2.loli.net/2023/07/30/rIRdfqiWpEaDuY1.png" width="400" alt="An item occupying the upper-left corner of a grid">

### Define the container

Set the container's dimensions and give it `display: grid`.

  ```css
  .container{
    /* width: ; */
    /* height: ; */
  
    display: grid;
  }
  ```

Use `gap` to set the space between cells. The older property name is `grid-gap`. Without a gap, neighboring tracks touch.

Set the column widths with `grid-template-columns` and row heights with `grid-template-rows`. Each property takes a list of track sizes. For example, `30px` sets a fixed size, `auto` lets the browser size the track, and `1fr` assigns one share of the remaining space. [Grid track sizing on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns)

Here, `repeat(6, 1fr)` creates six equal-width columns. The same pattern creates five equal-height rows.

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

Here is the empty grid before we add the item.

<img src="https://s2.loli.net/2023/07/30/djXWHfybEIZqOGs.png" width="400" alt="An empty grid with equal track sizes">

### Position a cell

To make an item two tracks wide and two tracks tall, start at line 2 and end at line 4 on both axes. Grid line numbers can also count backward from the end of an axis.

  ```css
  .cell{
    grid-row: 2/4;  
    /* 当然也可以写成grid-row: -3/-1 */
    grid-column: 2/4;
    /* 这里也可以写成grid-row: -4/-2 */
    /* background-color: red; */
  }
  ```

<img src="https://s2.loli.net/2023/07/30/aAYxotD1X3gmFq5.png" width="400" alt="A cell spanning two columns and two rows">

I also built a tool for designing evenly spaced grids. [Grid layout designer on Gitee](https://gitee.com/Ryan-zhou/grid-layout-gui)

## A single row or column

Grid also works for a layout with just one row. In this four-column example, the first two columns are 30 and 50 pixels wide, the last is 20 pixels wide, and the third takes the remaining space.

<img src="https://s2.loli.net/2023/07/30/YDifaoVc1SIHBWK.png" width="400" alt="Four columns with a flexible third column">

  ```css
  .container{
    display: grid;
    /* 分为4列，其中分别占30px, 50px, 自动宽度, 20px */
    grid-template-columns: 30px 50px auto 20px;
    width: 400px;
    height: 100px;
  }
  ```
