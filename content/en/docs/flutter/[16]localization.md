---
title: "Localization"
order: 16
hash: 78034b35a855c9cb1a9330b9f5940e22aecd1de70de3d7c4523eb1e18e5f6bd3
---

## Localizing System Space (e.g., Copying, Pasting Text)

Operate within the `pubspec.yaml` file:

```yaml
dependencies:
  # 添加下面的内容
  flutter_localizations:
    sdk: flutter
```


Add languages in the `Material App`:

```dart
// 注意添加导入
import 'package:flutter_localizations/flutter_localizations.dart';

class _MainAppState extends State<MainApp> {

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      // 添加下面两个属性
      localizationsDelegates: [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate
      ],
      supportedLocales: [
        Locale('en', 'US'), // 美国英语
        Locale('zh', 'CN'), // 中文简体
      ],

      // 其它内容...
    );
  }
}
```


Note that this modification will not adapt to macOS system menus; you'll need to change the system language in Xcode.