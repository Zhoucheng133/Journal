---
title: "本地化"
titleEn: "Localization"
order: 16
legacy: "/dev/flutter/15_本地化"
---

## 对系统空间做本地化（例如复制，粘贴等文本）

在`pubspec.yaml`文件中操作：

```yaml
dependencies:
  # 添加下面的内容
  flutter_localizations:
    sdk: flutter
```

在`Material App`中添加语言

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

注意，这个修改不会自适应macOS的系统菜单，需要从Xcode中修改系统语言
