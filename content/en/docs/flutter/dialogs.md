---
title: "Dialog Pop-up"
titleEn: "Dialogs"
order: 18
legacy: "/dev/flutter/17_dialog"
hash: 0aac7d798b3a7723b2956126b21f17ffc06645c5387a4586eebbee50676c6966
---

Note: This document uses Flutter's native Material-style Dialog and the iOS-style Dialog.

Other styles of Dialog are available on [pub.dev](https://pub.dev); refer to their developer documentation for details.

## Parameter Passing

Note that if you need to implement the `showDialog` method within a function, you must pass a `context` parameter: `BuildContext context`. Theoretically, if this parameter is not manually provided, Flutter will search for the nearest context in the current scope. **However, this approach is not recommended.** Always ensure you include this parameter when using the method.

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

## Specify a Route

By specifying a route, you can prevent interference with other pages or dialog boxes when closing the current dialog box.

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


When making the call, assign it to a parameter; when closing, use `removeRoute` instead of `pop`.

```dart
// 显示对话框
Route routeDialog = showRouteDialog(context, "Title", "Content");
Navigator.of(context).push(fixedDialog);

// ...

// 关闭这个对话框
Navigator.of(context).removeRoute(routeDialog);
```

## Using `setState` in `Dialog`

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

## Usage in `initState`

> [!warning]
> Do not use this when there is no Scaffold at the parent level, such as in this case:

```dart
@override
void initState(){
  // ...错误的用法
  showDialog(
    // ...
  )
}
```


If you need to call it when the app opens, you must use a callback function to wait for the `context` to finish loading.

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

## Disable Closing by Clicking on Blank Space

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

## Note on Soft Keyboard Overlap

If the content of a Dialog is too long, it may overflow the page or be obscured by the mobile soft keyboard. This issue can be resolved using `SingleChildScrollView`.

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