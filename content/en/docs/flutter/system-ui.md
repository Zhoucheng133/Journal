---
title: System UI
order: 26
legacy: /dev/flutter/25_系统相关
sourceHash: 9c692c4780411ceeb5806fb8bf48dd9987dadbb6b1b446fc4c2a56d6cdaddebf
---

## Lock fixed direction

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

## Andre Device UI Mode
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
> Don't let the U.I. content be outside the security zone. See you in detail.[Length parameters](/en/docs/flutter/sizing-and-constraints/)

## MacOS system menu

Menu Template

> [!warning]
> System buttons need to set languages in Xcode if they are suitable for language, so the Chinese language can be found at the end of the page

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
              type: PlatformProvidedMenuItemType.toggleFullScreen,
            )
          ]
        )
      ]
    )
  ]
) : Container()
```

Language file, this document is located in`zh-Hans.lproj/MainMenu.strings`

I'll see you in code.[GitHub](https://github.com/Zhoucheng133/macOS_CHS/blob/main/MainMenu.strings)
