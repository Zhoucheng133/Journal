---
title: "GestureDetector"
order: 3
hash: 6db1d5dcdfc53b44b284d41bfd638ceb9da726a3da391102e9c90865a8198683
---

Using `Container` as a button

## Click Operations

```dart
return GestureDetector(
  onTap: (){
    // 按下的操作
  },
  child: Container(
    decoration: BoxDecoration(
      // 样式
    ),
    child: Center(
      child: Text("按钮")
    )
  )
);
```

## Right-Click Operations

```dart
return GestureDetector(
  onSecondaryTap: (){
    // 右键操作
  },
  child: // 其它Widget
)
```

## Swipe Gestures

```dart
return GestureDetector(
  onVerticalDragUpdate: (details){
    // 上下滑动的操作
    if(details.delta.dy<-10){
      // 向上滑动为负值，向上滑动超过10的操作
    }
    if(detail.delta.dy>10){
      // 向下滑动为正值，向下滑动超过10的操作
    }
  },
  onHorizontalDragUpdate: (details){
    if(details.delta.dy<-10){
      // 向左滑动为负值，向左滑动超过10的操作
    }
    if(detail.delta.dy>10){
      // 向右滑动为正值，向右滑动超过10的操作
    }
  },
  child: Container(
    decoration: BoxDecoration(
      // 样式
    ),
    child: Center(
      child: Text("按钮")
    )
  )
);
```

## Notes

Note that the `Container` may appear "hollow" in some cases, for example:

```dart
return GestureDetector(
  onTap: (){
    // 按下的操作
  },
  child: Container(
    child: Text("按钮")
  )
);
```


In such cases, actions will only take effect when clicking the "Button," which is a `Text` element. The solution is as follows:

```dart
return GestureDetector(
  onTap: (){
    // 按下的操作
  },
  child: Container(
    color: Colors.transparent,	// 添加颜色或者这样使用透明颜色
    child: Text("按钮")
  )
);
```