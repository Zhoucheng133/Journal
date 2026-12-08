---
title: "Dark mode"
titleEn: "Dark mode"
order: 30
legacy: "/dev/flutter/29_Dark mode"
hash: 9c4f6da35473f6c88be5ab2a9cea5a11ceeaed87d273e8d8f96b071ba8208aef
---

## Setting Up MaterialApp

## Using google_fonts

```dart
@override
Widget build(BuildContext context) {

  final brightness = MediaQuery.of(context).platformBrightness;

  return MaterialApp(
    theme: brightness==Brightness.dark ? ThemeData.dark().copyWith(
      textTheme: GoogleFonts.notoSansScTextTheme().apply(
        bodyColor: Colors.white,
        displayColor: Colors.white, 
      ),
      colorScheme: ColorScheme.fromSeed(
        seedColor: Colors.lime, // 主题色
        brightness: Brightness.dark,
      ),
    ) : ThemeData(
      colorScheme: ColorScheme.fromSeed(seedColor: Colors.lime), // 主题色
      textTheme: GoogleFonts.notoSansScTextTheme(),
    ),
    debugShowCheckedModeBanner: false,
    home: Scaffold(
      body: // 主页
    ),
  );
}
```

### Using External Fonts

```dart
@override
Widget build(BuildContext context) {

  final brightness = MediaQuery.of(context).platformBrightness;

  return MaterialApp(
    theme: ThemeData(
      brightness: brightness,
      // brightness: themeGet.darkMode.value ? Brightness.dark : Brightness.light, // 外部控制?
      fontFamily: 'Noto', 
      colorScheme: ColorScheme.fromSeed(
        seedColor: Colors.green,
        brightness: brightness,
        // brightness: themeGet.darkMode.value ? Brightness.dark : Brightness.light, // 外部控制?
      ),
      textTheme: brightness==Brightness.dark ? ThemeData.dark().textTheme.apply(
      // textTheme: themeGet.darkMode.value ? ThemeData.dark().textTheme.apply( // 外部控制?
        fontFamily: 'Noto',
        bodyColor: Colors.white,
        displayColor: Colors.white,
      ) : ThemeData.light().textTheme.apply(
        fontFamily: 'Noto',
      ),
    ),
    debugShowCheckedModeBanner: false,
    home: Scaffold(
      body: // 主页
    ),
  );
}
```

## Switching to Dark Mode for the window_manager Button on Desktop Platforms

```dart
// 其他按钮同理
return WindowCaptionButton.minimize(
  onPressed: minWindow,
  brightness: Theme.of(context).brightness,
),
```