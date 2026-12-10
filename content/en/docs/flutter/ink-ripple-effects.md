---
title: "Water Ripple Effect"
order: 28
hash: 921f8b37d6d30fabd857a769c6c5e974c9af44892b8ec01da407b261f2a23d7f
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