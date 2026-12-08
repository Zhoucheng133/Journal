---
title: "MouseRegion"
titleEn: "MouseRegion"
order: 12
legacy: "/dev/flutter/11_mouseregion"
hash: 6c1263eb20a0e61eba65c59d61a49d2fd5f13bd3c72fa975308f46830891a2e3
---

## Modify Mouse Style

```dart
return MouseRegion(
  // 当鼠标移动到这里的时候使用"SystemMouseCursors.click"这个样式
  cursor: SystemMouseCursors.click,
  child: // ...
);
```

## Floating Operations

```dart
return MouseRegion(
  // 注意所有的函数都有参数
  onEnter: (event) {
    // 鼠标进入，即hover的操作
  },
  onExit: (event) {
    // 鼠标离开的操作
  },
  child: // ...
);
```

## Changing Styles via Hover

```dart
bool hover=false;
return MouseRegion(
  onEnter: (e){
    // 如果鼠标进入，则设置hover为true
    setState((){
      hover=true;
    });
  },
  onExit: (e){
    // 如果鼠标离开，则设置hover为false
    setState((){
      hover=false;
    });
  },
  child: AnimatedContainer(
    // 过渡动画时长尾300毫秒
    duration: Duration(milliseconds: 300),
    // 通过hover这个参数判断需要将AnimatedContainer设定为什么颜色
    color: hover==true ? Colors.grey : Colors.white,
  )
);
```