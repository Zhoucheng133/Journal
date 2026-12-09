---
title: "Localization"
titleEn: "Localization"
order: 16
hash: fd63fffc3fc0eab04e30a331a6f2d3f972ccb7171e077e90791158dc9da4f6a9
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


Note that this modification will not adapt to macOS system menus; you need to change the system language in Xcode.