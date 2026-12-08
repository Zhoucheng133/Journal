---
title: "Water ripple effect"
titleEn: "Ink ripple effects"
order: 28
legacy: "/dev/flutter/27_水波纹效果"
hash: 61491575a3961eb6e7c265f834c86fbec84ff8ce92a70cd1fc49d88f6603d136
---

## Add a Water Ripple Effect

### If There Is No Background Color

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

### If There Is a Background Color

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

### If It’s a Perfect Rectangle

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