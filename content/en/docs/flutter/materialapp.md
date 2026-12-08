---
title: "Material App"
titleEn: "MaterialApp"
order: 25
legacy: "/dev/flutter/24_materialapp"
hash: 955db66598262a48ab59158801ba11ff7f5779a322ef15141b644664f400c38e
---

## Basic Structure of a Material App

```dart
return MaterialApp(
  // 是否显示Debug的标识
  debugShowCheckedModeBanner: false,
  theme: ThemeData(
    // 主题色
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
    // 使用Material样式, 默认为true
    useMaterial3: true,
    // 默认字体, 详细见Text样式
    textTheme: GoogleFonts.notoSansScTextTheme(),
    // 水波纹效果, transparent表示不显示水波纹效果
    splashColor: Colors.transparent,
  ),
  home: const Scaffold(
    // 页面内容...
  ),
);
```