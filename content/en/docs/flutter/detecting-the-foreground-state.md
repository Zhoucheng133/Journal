---
title: "Detecting Foreground State"
titleEn: "Detecting Foreground State"
order: 17
legacy: "/dev/flutter/16_判断前台运行"
hash: 8c8d0361b9ba8e0a7c600aeb1ae5f8a18d2acf7a93d9203bd84c80d4cb82009d
---

Note: Generally used on mobile devices.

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