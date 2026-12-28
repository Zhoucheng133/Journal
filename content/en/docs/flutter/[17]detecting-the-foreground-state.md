---
title: "Determine Frontend Operation"
order: 17
hash: 18228485739a4bf4e6f83532afedd917f0283edf7e3cd9ea5643b6dedcb41bb0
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