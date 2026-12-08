---
title: "Dialog 弹窗"
titleEn: "Dialogs"
order: 18
legacy: "/dev/flutter/17_dialog"
---

注意，本文使用的是Flutter原生的Material风格Dialog和iOS风格的Dialog

在[pub.dev](https://pub.dev)中有其它风格的Dialog，参加其开发者文档

## 参数传递

注意，如果你需要在某个函数中实现`showDialog`方法，需要传递一个context参数：`BuildContext context`，理论上如果没有手动传递这个参数，Flutter会寻找上下文中最近的context，**但是不建议这样使用**，务必在使用的时候添加上这样的参数

```dart
void dialogFunction(BuildContext context){
  showDialog(
    context: context,
    // 其它内容...
  );
}
```

## Material Dialog

```dart
showDialog(
  context: context,
  builder: (context) {
    return AlertDialog(
      title: Text('提示'),
      content: Text('这是一个对话框'),
      actions: <Widget>[
        ElevatedButton(
          onPressed: () {
            // 点击取消之后的操作
            Navigator.pop(context);
          }, 
          child: Text("取消")
        ),
        FilledButton(
          onPressed: () async {
            // 点击确定之后的操作
            Navigator.pop(context);
          }, 
          child: Text("确定")
        ),
      ],
    );
  },
);
```

## iOS Dialog

```dart
showDialog(
  context: context,
  builder: (context) {
    return CupertinoAlertDialog(
      title: Text('提示'),
      content: Text('这是一个iOS风格的对话框'),
      actions: <Widget>[
        CupertinoDialogAction(
          child: Text('取消'),
          onPressed: () {
            // 点击取消之后的操作
            Navigator.pop(context);
          },
        ),
        CupertinoDialogAction(
          child: Text('确定'),
          onPressed: () {
            // 点击确定之后的操作
            Navigator.pop(context);
          },
        ),
      ],
    );
  },
);
```

## 指定路由

通过指定路由可以防止在关闭对话框的时候干涉到其他的页面或者对话框

```dart
Route showRouteDialog(BuildContext context, String title, String content) {
  return DialogRoute(
    context: context, 
    builder: (context)=>AlertDialog(
      title: Text(title),
      content: Text(content),
    )
  );
}
```

调用的时候赋值给一个参数，关闭的时候使用`removeRoute`而不是`pop`

```dart
// 显示对话框
Route routeDialog = showRouteDialog(context, "Title", "Content");
Navigator.of(context).push(fixedDialog);

// ...

// 关闭这个对话框
Navigator.of(context).removeRoute(routeDialog);
```

## 在`Dialog`中使用`setState`

```dart
showDialog(
  context: context, 
  builder: (BuildContext context)=>AlertDialog(
    title: /** 标题 */,
    content: StatefulBuilder(
      builder: (BuildContext context, StateSetter setState) {
        // ...
      },
    ),
    actions: [
      // ...
    ]
  ),
);
```

## 在`initState`中使用

> [!warning]
> 不要在父层级没有Scafford的情况使用它，例如这样

```dart
@override
void initState(){
  // ...错误的用法
  showDialog(
    // ...
  )
}
```

如果需要在App打开的时候调用，需要使用回调函数，等待`context`加载完成

```dart
@override
void initState(){
  WidgetsBinding.instance.addPostFrameCallback((_) {
    showDialog(
      context: context, 
      builder: (BuildContext context)=>AlertDialog(
        // ...其他内容
      )
    );
  });
}
```

## 禁用点击空白处关闭

```dart
showDialog(
  context: context,
  barrierDismissible: false, 
  builder: (context) => AlertDialog(
    title: Text('提示'),
    content: Text('这是一个不可取消的对话框'),
    actions: [
      TextButton(
        child: Text('确定'),
        onPressed: () => Navigator.of(context).pop(),
      ),
    ],
  ),
);

```

## 注意软键盘遮挡

如果Dialog的内容过长，可能会导致超出页面，或者移动端软键盘遮挡内容，可以使用`SingleChildScrollView`解决

```dart
showDialog(
  context: context,
  builder: (context) {
    return AlertDialog(
      title: Text('输入信息'),
      content: SingleChildScrollView(
        child: Column(
          // 注意设置Column的最小高度
          mainAxisSize: MainAxisSize.min,
          children: [
            // 内容...
          ],
        ),
      ),
      // ...
    );
  },
);
```
