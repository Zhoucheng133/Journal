---
title: "Scaffold"
titleEn: "Scaffold"
order: 10
legacy: "/dev/flutter/9_scaffold"
hash: ea64b9fb0c63aaf27e10ed60deceacc836d4e6bb63379adb36bf90c9d11820b9
---

For `MaterialApp`, see [24: MaterialApp](/zh/docs/flutter/materialapp/)

## Basic Parameters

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

## Components

### AppBar

The top bar, which typically displays the title of the current page:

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

The bottom navigation bar navigates to different pages. Note that `BottomNavigationBar` requires a minimum of 2 items.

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


Items are as follows:

```dart
items: [
  BottomNavigationBarItem(
    icon: Icon(Icons.home), // 图标是什么
    label: "主页", //文本显示什么
  ),
  // ... (至少写两个BottomNavigationBarItem)
]
```


Alternatively, use NavigationBar:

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

A button that floats on the right side (by default), with a circular shape as the default style.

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

## Some Issues

> **Tip**
> For `BottomNavigationBar`, it may be lifted up by the soft keyboard when in use. In this case, you need to modify it as follows:

```dart
return Scaffold(
  // 添加下面这行表示不希望受到软键盘的影响
  resizeToAvoidBottomInset: false,
  // ...
);
```


> **Tip**
> In newer versions of Flutter, the AppBar might be affected by ListView. In this case, you need to modify it as follows:

```dart
return Scaffold(
  appBar: AppBar(
    backgroundColor: Theme.of(context).colorScheme.surface,
    scrolledUnderElevation: 0.0,
    // ...
  ),
);
```