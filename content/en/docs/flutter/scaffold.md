---
title: Scaffold
order: 10
legacy: /dev/flutter/9_scaffold
sourceHash: ea64b9fb0c63aaf27e10ed60deceacc836d4e6bb63379adb36bf90c9d11820b9
---

Yeah.`MaterialApp`See. [24: MaterialApp](/en/docs/flutter/materialapp/)

## Basic parameters

```dart
return Scaffold(
  backgroundColor: Colors.white, // 背景颜色
  resizeToAvoidBottomInset: false, // 见文末常见问题
  body: Home(), // 页面入口，这里是一个Widget
  app: AppBar(), // 顶部栏，见组件-AppBar
  bottomNavigationBar: BottomNavigationBar(), // 底部导航栏，见组件-BottomNavigationBar
  floatingActionButton: FloatingActionButton(), // 浮动按钮，见组件-FloatingActionButton
)
```

## Component

### AppBar

Top bar, general display of the title of the current page:

```dart
String title="主页"
return Scaffold(
  appBar: AppBar(
    title: Text(title), // 设置appBar文字
    leading: Icon(Icons.home), // AppBar左侧内容
    action: Icon(Icons.add), // AppBar右侧内容
    flexibleSpace: SizedBox(), // 灵活区域，可以添加图片修改等
    backgroundColor: Colors.white, // 背景颜色
    foregroundColor: Colors.blue, // 前景色
  ),
);
```

### BottomNavigationBar

Bottom Navigator Bar, Navigating to different pages.Attention.`BottomNavigationBar`The required quantity shall not be less than 2

```dart
int curIndex=0;
return Scaffold(
	bottomNavigationBar: BottomNavigationBar(
    currentIndex: curIndex, // 当前的索引值
    onTap: (index){}, // 点击item操作（一般为setState currentIndex）
    items: [], // 具体的item
    backgroundColor: Colors.white, // 背景颜色
    selectedItemColor: Colors.blue, // 选中的颜色
    unselectedItemColor: Colors.grey, // 没有选中的颜色
  ),
);
```

Items are:

```dart
items: [
  BottomNavigationBarItem(
    icon: Icon(Icons.home), // 图标是什么
    label: "主页", //文本显示什么
  ),
  // ... (至少写两个BottomNavigationBarItem)
]
```

Or use Navigation Bar

```dart
return Scaffold(
	bottomNavigationBar: NavigationBar(
    destinations: [
      NavigationDestination(
        icon: Icon(Icons.home), // 图标是什么
        label: "主页",  //文本显示什么
      ),
      // ... (至少写两个NavigationDestination)
    ],
    selectedIndex: curIndex,
    onDestinationSelected: (int index){}, // 点击item操作（一般为setState currentIndex）
  ),
);
```

### FloatingActionButton

(Default) Suspended right button, default to circle

```dart
return Scaffold(
  floatingActionButton: FloatingActionButton(
    onPressed: (){}, // 按下后的操作
    child: Icon(Icons.add), // 图标是什么
    foregroundColor: Colors.blue, // 前景色
    backgroundColor: Colors.white, // 背景颜色
  ),
);
```

## Some questions

> **Hint**
> Yeah.`BottomNavigationBar`, there will be a problem of being lifted from the keyboard when using the diskette, and this is what needs to be done:

```dart
return Scaffold(
  // 添加下面这行表示不希望受到软键盘的影响
  resizeToAvoidBottomInset: false,
  // ...
);
```

> **Hint**
> Appbar in the new version of Flutter may be affected by ListView, and this is what we need to do.

```dart
return Scaffold(
  appBar: AppBar(
    backgroundColor: Theme.of(context).colorScheme.surface,
    scrolledUnderElevation: 0.0,
    // ...
  ),
);
```
