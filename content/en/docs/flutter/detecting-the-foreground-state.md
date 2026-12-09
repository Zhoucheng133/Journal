---
title: "Detecting Foreground State"
titleEn: "Detecting the foreground state"
order: 17
hash: 2405ec836fc60b531b098ab05a61bdfb091746ac730d19bb0d497d838d6f3e22
---

Note: This is generally used on mobile devices.

```dart
// 注意添加 with WidgetsBindingObserver
class _MainAppState extends State<MainApp> with WidgetsBindingObserver{
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) {
      // 应用进入前台 
    } else {
      // 应用进入后台 
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    // 注意在initState中绑定
    WidgetsBinding.instance.addObserver(this);
  }
}
```