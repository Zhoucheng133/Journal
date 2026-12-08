---
title: Icons
order: 20
legacy: /dev/flutter/19_图标
sourceHash: b535ef4603614d0daed5dc2e1a0fdb8d7b4624a32b18a3af48122af1e53dffda
---

Note the icon source, this document is to`Material 3`Icon for example

## Basic use

```dart
return Icon(
  Icons.home, // 图标名称
  size: 16, // 图标大小
  color: Colors.blue, // 图标颜色
)
```

All Google icons can[Click here.](https://fonts.google.com/icons)View

## Animation

Attention.`AnimatedIcon`**I can't.**Use to create icon animations, for example by changing icon colour animations

### Method I: Use`AnimatedSwitcher`

```dart
// 无效的AnimatedSwitcher，因为每个Icon没有指定的Key
return Obx(()=>
  AnimatedSwitcher(
    duration: const Duration(milliseconds: 200),
    child: useBlue ? Icon(
      Icons.home,
      color: Colors.blue,
    ) : Icon(
      Icons.home,
      color: Colors.red,
    )
  )
);
```

Correct practice:
```dart
return Obx(()=>
  AnimatedSwitcher(
    duration: const Duration(milliseconds: 200),
    child: useBlue ? Icon(
      key: ValueKey("blue")
      Icons.home,
      color: Colors.blue,
    ) : Icon(
      key: ValueKey("red")
      Icons.home,
      color: Colors.red,
    )
  )
);
```

### Method II (recommendation): Use Tween

```dart
return TweenAnimationBuilder(
  tween: ColorTween(end: controller.val.value==1 ? Colors.blue : Colors.red), 
  duration: const Duration(milliseconds: 200), 
  builder: (_, value, __) => Icon(
    Icons.home,
    color: value,
  )
);
```
