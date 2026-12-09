---
title: "System-Related"
titleEn: "System UI"
order: 26
hash: 8e20d85db2c4746df6b458f59edf9231a60f16cd9165b2b0d3e6fa2096c2a5b3
---

## Locking to a Fixed Direction

```dart
// 在main.dart中
WidgetsFlutterBinding.ensureInitialized();
SystemChrome.setPreferredOrientations([
  // 这里只添加允许的方向
  DeviceOrientation.portraitUp,     // 顶部朝上
  DeviceOrientation.portraitDown,   // 顶部朝下
  DeviceOrientation.landscapeLeft,  // 左侧朝上
  DeviceOrientation.landscapeRight  // 右侧朝上
]);
```

## Android Device UI Mode
```dart
// 在主函数指向的Widget中：
class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    // 这里设置UI模式为没有空隙，即可以在导航条或者“刘海”后面添加内容
    SystemChrome.setEnabledSystemUIMode(SystemUiMode.edgeToEdge);
    // 其它内容
  }
}
```


> [!warning]
> Do not place UI content outside the safe area. For details, see [Sizing and Constraints](/zh/docs/flutter/sizing-and-constraints/).

## macOS System Menu

Menu Template

> [!warning]
> To adapt system buttons to different languages, you must set the language in Xcode. For Simplified Chinese, see the end of this page.

## Section 4/5

This section will introduce how to configure system parameters to optimize performance. Please ensure all settings comply with security standards to avoid potential risks.

- Check version compatibility: Ensure the software and hardware versions match;  
- Adjust performance parameters: Tune key metrics based on load requirements.  

> **Note**: After modifying the configuration, you must restart the service; otherwise, the changes may not take effect.  

----  

```dart
return Platform.isMacOS ? PlatformMenuBar(
  menus: [
    PlatformMenu(
      label: "App 名称",
      menus: [
        PlatformMenuItemGroup(
          members: [
            PlatformMenuItem(
              label: "关于 App",
              onSelected: (){
                // 显示关于
              }
            )
          ]
        ),
        PlatformMenuItemGroup(
          members: [
            PlatformMenuItem(
              label: "设置",
              shortcut: const SingleActivator(
                LogicalKeyboardKey.comma,
                meta: true,
              ),
              onSelected: (){
                // 前往设置
              }
            ),
          ]
        ),
        const PlatformMenuItemGroup(
          members: [
            PlatformProvidedMenuItem(
              enabled: true,
              type: PlatformProvidedMenuItemType.hide,
            ),
            PlatformProvidedMenuItem(
              enabled: true,
              type: PlatformProvidedMenuItemType.quit,
            ),
          ]
        ),
      ]
    ),
    PlatformMenu(
      label: "编辑",
      menus: [
        PlatformMenuItem(
          label: "拷贝",
          onSelected: (){
            final focusedContext = FocusManager.instance.primaryFocus?.context;
            if (focusedContext != null) {
              Actions.invoke(focusedContext, CopySelectionTextIntent.copy);
            }
          }
        ),
        PlatformMenuItem(
          label: "粘贴",
          onSelected: (){
            final focusedContext = FocusManager.instance.primaryFocus?.context;
            if (focusedContext != null) {
              Actions.invoke(focusedContext, const PasteTextIntent(SelectionChangedCause.keyboard));
            }
          },
        ),
        PlatformMenuItem(
          label: "全选",
          onSelected: (){
            final focusedContext = FocusManager.instance.primaryFocus?.context;
            if (focusedContext != null) {
              Actions.invoke(focusedContext, const SelectAllTextIntent(SelectionChangedCause.keyboard));
            }
          }
        )
      ]
    ),
    const PlatformMenu(
      label: "窗口", 
      menus: [
        PlatformMenuItemGroup(
          members: [
            PlatformProvidedMenuItem(
              enabled: true,
              type: PlatformProvidedMenuItemType.minimizeWindow,
            ),
            PlatformProvidedMenuItem(
              enabled: true,

```dart
type: PlatformProvidedMenuItemType.toggleFullScreen,
)
]
)
]
)
]
) : Container()
```

语言文件，这个文件位于`zh-Hans.lproj/MainMenu.strings`

代码见[GitHub](https://github.com/Zhoucheng133/macOS_CHS/blob/main/MainMenu.strings)

```