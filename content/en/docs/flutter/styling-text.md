---
title: Styling text
order: 8
legacy: /dev/flutter/7_text样式
sourceHash: d9e7dfff446ecd8c016c3041fd9c69421040388690cf4a528506cdff1affcb44
---

## Colours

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

## Thick Fonts

```dart
return Text(
  "Hello world!",
  style: TextStyle(
    // 在这里修改字体粗细
    fontWeight: FontWeight.bold,
  )
);
```

Note: As the default font does not fully support all Chinese font sizes, settings are set by default`fontWeight`May not be valid for Chinese. If you want to use Chinese, next section`修改字体`

## Font Animation

### Transition animation for changing font colours, etc.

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

### Transition animation to change text content (generally faded out)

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

## Use the font provided by Google

Install google_fonts:
```bash
flutter pub add google_fonts
```
Set as Default Font
```dart
return MaterialApp(
  theme: ThemeData(
    // 简体中文
    textTheme: GoogleFonts.notoSansScTextTheme(),
  ),
)
```

> [!warning]
> The new version of Flutter defaulted on the MacOS platform to disable the network request, while Google Font needed the font for the network request, so you needed to set it up.

You need to be in`macos/Runner/Release.entitlements`and`macos/Runner/DebugProfile.entitlements`Add

```entitlements
<key>com.apple.security.network.client</key>
<true/>
```


## Use local fonts

### Get Fonts

You need to have your own font.[Download here.](https://www.alibabafonts.com/#/font)

When you download it, you get a complete font package, including bold, fine and conventional.**Note that too many fonts can lead to a larger packaged App if you import it into the project as required**

### Configure Fonts

Yes.`pubspec.yaml`Import fonts in files, here`PuHui`Font examples, font files stored in`assets/fonts`Under Directory

```yaml
flutter:
  fonts:
    - family: "PuHui"
      fonts:
        - asset: fonts/AlibabaPuHuiTi-3-Regular.ttf
```

### Set as Default Font

Creating`MaterialApp`_Other Organiser

```dart
return MaterialApp(
  theme: ThemeData(
    // 在这里修改默认的字体
    fontFamily: "PuHui",
  ),
  //其它代码...
);
```
