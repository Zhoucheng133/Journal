---
title: "Water ripple effect"
titleEn: "Ink ripple effects"
order: 28
hash: 9d594d1aa5f0f00fbcb61d5346fb4f0a45988515a3e4e12ef090cad2e4d26905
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