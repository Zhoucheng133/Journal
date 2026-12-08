---
title: "Routing"
titleEn: "Navigation"
order: 23
legacy: "/dev/flutter/22_路由"
hash: f543c11885f38703ba2539eafd16fd405b63b3bde4d0ad44ae4d8ec16b038a8e
---

Flutter's built-in `Router` enables navigation between different pages.

## Navigate to a Page

```dart
// 如果是在函数中使用，传递BuildContext参数
void route(BuildContext context){
  Navigator.push(
    context, 
    // Material风格的路由跳转
    MaterialPageRoute(builder: (context) => newPage())
    // iOS风格的路由跳转
    CupertinoPageRoute(builder: (context) => newPage())
  );

  // 如果使用GetX

  Get.to(()=>newPage());
}
```

## Return Page

```dart
// 如果是在函数中使用，传递BuildContext参数
void route(BuildContext context){
  // 也可以用于弹窗消失
  Navigator.of(context).pop();

  // 如果使用GetX
  Get.back();
}
```