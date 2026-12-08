---
title: GestureDetector
order: 3
legacy: /dev/flutter/2_gesturedetector
sourceHash: 9c4186d783932d72c6509021b7f23f5da2b1820773ebe5a548bb6924b42aba30
---

Use`Container`As a button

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

## Right-click operation

```dart
return GestureDetector(
  onSecondaryTap: (){
    // 右键操作
  },
  child: // 其它Widget
)
```

## Slide Operation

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

## Remarks

Attention.`Container`There may be “empty” situations, such as:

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

Only click on the button at this time.`Text`It's only when it works. The solution is:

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
