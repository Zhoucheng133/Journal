---
title: Dialogs
order: 18
legacy: /dev/flutter/17_dialog
sourceHash: 0aac7d798b3a7723b2956126b21f17ffc06645c5387a4586eebbee50676c6966
---

This paper is based on the original Material and iOS-style Dialogs.

Yes.[pub.dev](https://pub.dev)There are other styles of Dialog to participate in the developer 's document

## Parameter Transfer

Note, if you need to achieve in a function`showDialog`method, a context parameter is passed:`BuildContext context`Theoretically, if there was no manual transmission of this parameter, Flutter would look for the nearest context in the context.**But it's not recommended.**, it is important to add this parameter when used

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

## Specify route

By specifying a route you can prevent interference with other pages or dialogue boxes when closing the dialogue box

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

Gives a parameter when calling, uses it when closing`removeRoute`Not that.`pop`

```dart
// 显示对话框
Route routeDialog = showRouteDialog(context, "Title", "Content");
Navigator.of(context).push(fixedDialog);

// ...

// 关闭这个对话框
Navigator.of(context).removeRoute(routeDialog);
```

## Yes.`Dialog`Use`setState`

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

## Yes.`initState`Use

> [!warning]
> Don't use it when there's no Scaford at the parent level, for example.

```dart
@override
void initState(){
  // ...错误的用法
  showDialog(
    // ...
  )
}
```

If you need to call when the App opens, use a callback function and wait`context`Load complete.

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

## Disable clicking Space Close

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

## Watch out for the keyboard.

If the Dialog content is too long, it may result in over-pages or mobile disks blocking the contents, which can be used`SingleChildScrollView`Solve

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
