---
title: "Routing"
titleEn: "Navigation"
order: 23
hash: 8c75d0e2d88a994f6211264d7e4ad569b84d3bcaf38bf9a1135be18bb166ae71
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