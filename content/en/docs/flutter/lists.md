---
title: "Lists"
titleEn: "Lists"
order: 24
hash: 8e85071e2dc0edd0c6e98f47c2a469075827dea6a3c860b83aac2e82c6274f9a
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

## Iterative List

```dart

var list=["text1", "text2", "text3", "text4"]

return ListView.builder(
  controller: listScroll,
  itemCount: list.length,
  itemBuilder: (BuildContext context, int index) => //...
)
```


Or use it like this:

> [!warning]
> This method is strongly discouraged if the list length is determined by a variable, as it does not utilize "lazy loading" and will severely impact performance when the list becomes too long.

```dart
return ListView(
  controller: listScroll,
  children: List.generate(list, (index){
    return // ...
  })
)
```