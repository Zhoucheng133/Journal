---
title: Ink ripple effects
order: 28
legacy: /dev/flutter/27_水波纹效果
sourceHash: 61491575a3961eb6e7c265f834c86fbec84ff8ce92a70cd1fc49d88f6603d136
---

## Add a waterline effect

### No background colour

```dart
return Ink(
  child: InkWell(
    onTap: (){
      // 点击操作
    },
    child: // 子组件
  )
);
```

### If there's a background color

```dart
return Material(
  color: Colors.blue,
  child: InkWell(
    onTap: (){
      // 点击操作
    },
    child: // 子组件
  )
);
```

### If it's very formal,

```dart
return Material(
  color: Colors.blue,
  borderRadius: BorderRadius.circular(10),
  clipBehavior: Clip.antiAlias,
  child: InkWell(
    onTap: (){
      // 点击操作
    },
    child: // 子组件
  )
);
```
