---
title: "水波纹效果"
titleEn: "Ink ripple effects"
order: 28
legacy: "/dev/flutter/27_水波纹效果"
---

## 添加一个水波纹效果

### 如果没有背景颜色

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

### 如果有背景颜色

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

### 如果非常规矩形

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
