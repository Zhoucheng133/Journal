---
title: "Styling text"
titleEn: "Styling text"
order: 8
legacy: "/dev/flutter/7_styling_text"
hash: d9e7dfff446ecd8c016c3041fd9c69421040388690cf4a528506cdff1affcb44
---

## Colors

```dart
return Text(
  "Hello world!",
  style: TextStyle(
    // 在这里修改颜色
    color: Colors.red,
  )
);
```

## Font Size

```dart
return Text(
  "Hello world!",
  style: TextStyle(
    // 在这里修改字体大小
    fontSize: 14,
  )
);
```

## Font Weight

```dart
return Text(
  "Hello world!",
  style: TextStyle(
    // 在这里修改字体粗细
    fontWeight: FontWeight.bold,
  )
);
```


Note: Since the default font does not fully support all font weights for Chinese characters, setting `fontWeight` may have no effect on Chinese text by default. If you want to use it with Chinese, see the next section, "Modifying Fonts."

## Font Animation

### Transition animations for changing font color and other parameters

```dart
// 使用AnimatedDefaultTextStyle代替Text
AnimatedDefaultTextStyle(
  duration: Duration(milliseconds: 200),
  style: TextStyle(
    fontSize: 14,
    // 注意，active是一个可变参数，通过setState改变参数，colorA和colorB是固定的颜色参数
    color: active ? colorA : colorB ,
  ),
  child: Text(
    "文本显示在这里",
  ),
),
```

### Transition animations for changing text content (typically fade-in/fade-out animations)

```dart
AnimatedSwitcher(
  duration: const Duration(milliseconds: 200),
  child: active ? Text(
    // 务必注意添加key值来告诉AnimatedSwitcher组件发生变化
    key: const ValueKey<int>(0),
    'ABC',
  ) : Text(
    key: const ValueKey<int>(1),
    'DEF'
  )
),
```

## Using Fonts Provided by Google

Install google_fonts:
```bash
flutter pub add google_fonts
```

Set as the default font
```dart
return MaterialApp(
  theme: ThemeData(
    // 简体中文
    textTheme: GoogleFonts.notoSansScTextTheme(),
  ),
)
```


> [!warning]
> Newer versions of Flutter disable network requests by default on macOS, but Google Fonts require a network request to load fonts. Therefore, you need to enable it.

You need to add this in `macos/Runner/Release.entitlements` and `macos/Runner/DebugProfile.entitlements`:

```entitlements
<key>com.apple.security.network.client</key>
<true/>
```

## Using Local Fonts

### Obtaining Fonts

You need to provide your own fonts, which can be downloaded [here](https://www.alibabafonts.com/#/font).

During the download process, you will receive a complete font package that includes bold, light, regular, and other styles. **Note: Import only the necessary fonts into your project, as including too many fonts will increase the size of the packaged app.**

### Configure Fonts

Import fonts in the `pubspec.yaml` file. Here, we use the `PuHui` font as an example, with the font files stored in the `assets/fonts` directory.

```yaml
flutter:
  fonts:
    - family: "PuHui"
      fonts:
        - asset: fonts/AlibabaPuHuiTi-3-Regular.ttf
```

### Set as Default Font

Modify the theme when creating a `MaterialApp`:

```dart
return MaterialApp(
  theme: ThemeData(
    // 在这里修改默认的字体
    fontFamily: "PuHui",
  ),
  //其它代码...
);
```