---
title: "GestureDetector"
titleEn: "GestureDetector"
order: 3
hash: 77e6bd983d41e2b9791fc8f11ea656d6ebc60dbdfd8b3b06e8b75e25fde2c6dd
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

Note that the `Container` might appear "hollow" in some cases, for example:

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


In such cases, actions will only take effect when clicking on the "Button," which is a `Text`. To resolve this:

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