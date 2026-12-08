---
title: Lists
order: 24
legacy: /dev/flutter/23_列表
sourceHash: 0f8e98115d9d347223c8a77c578a9b1014407a722edbbeed41c949de778fa5df
---

## Fixed List

```dart
return ListView(
  children: [
    // 列表内容...
  ]
)
```

If you need to use a styled scrollbar

```dart

// 添加一个Scroll Controller
ScrollController listScroll=ScrollController();

return Scrollbar(
  controller: listScroll,
  child: ScrollConfiguration(
    // 隐藏内部的ListView的滚动条
    behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
    child: ListView(
      controller: listScroll
      children: [

      ]
    )
  ),
)
```

## Walk-through List

```dart

var list=["text1", "text2", "text3", "text4"]

return ListView.builder(
  controller: listScroll,
  itemCount: list.length,
  itemBuilder: (BuildContext context, int index) => //...
)
```

Or use it this way:

> [!warning]
> If the length of the list is determined by a variable, this method is highly unrecommended so that it does not use " lazy loads" when the length of the list is too long to seriously affect performance

```dart
return ListView(
  controller: listScroll,
  children: List.generate(list, (index){
    return // ...
  })
)
```
