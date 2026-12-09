---
title: "Menus"
titleEn: "Menus"
order: 27
hash: 245d6752c86a93db48f9855bb9aee88a0e41740329f5f3c197ed669868ea9d76
---

## Using PopupMenuButton

```dart
return PopupMenuButton<int>(
  child: /* 这里按钮内容 */ ,
  onSelected: (value) {
    // 处理菜单项选择
  },
  itemBuilder: (context) => [
    PopupMenuItem(
      value: 1,
      child: Text('Option 1'),
    ),
    PopupMenuItem(
      value: 2,
      child: Text('Option 2'),
    ),
  ],
)
```

## Through Function Calls

```dart

void showFuncMenu(BuildContext context, TapDownDetails details){
  final tapPosition = details.globalPosition;
  var val=await showMenu(
    context: context,
    // 如果处于子路由中，添加这行:
    useRootNavigator: true,
    // 菜单位置
    position: RelativeRect.fromLTRB(
      tapPosition.dx,
      tapPosition.dy,
      tapPosition.dx,
      tapPosition.dy,
    ),
    items: [
      PopupMenuItem(
        value: 1,
        child: Text('Option 1'),
      ),
      PopupMenuItem(
        value: 2,
        child: Text('Option 2'),
      ),
    ]
  );
  // 接下来处理菜单选择的内容
}

return GestureDetector(
  onSecondaryTapDown: (val)=>showFuncMenu(context, val),
  child: /* 按钮内容 */
)
```

## If the Position Parameter Is Not Provided

```dart
class ShowMenuButton extends StatefulWidget {
  const ShowMenuButton({super.key});

  @override
  State<ShowMenuButton> createState() => _ShowMenuButtonState();
}

class _ShowMenuButtonState extends State<ShowMenuButton> {
  final GlobalKey menuBtn = GlobalKey();

  void showFuncMenu(BuildContext context){
    final RenderBox box = menuBtn.currentContext!.findRenderObject() as RenderBox;
    final RenderBox overlay = Overlay.of(context).context.findRenderObject() as RenderBox;
    final RelativeRect position = RelativeRect.fromRect(
      Rect.fromPoints(
        box.localToGlobal(Offset.zero, ancestor: overlay),
        box.localToGlobal(box.size.bottomRight(Offset.zero), ancestor: overlay),
      ),
      Offset.zero & overlay.size,
    );
    showMenu(
      context: context,
      position: position,
      items: // ...
    )
  }

  @override
  Widget build(BuildContext context) {
    return ElavatedButton(
      key: menuBtn,
      onPressed: () {
        showFuncMenu(context);
      },
      child: Text("按钮"),
    )
  }
}
```