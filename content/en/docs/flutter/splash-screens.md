---
title: "Splash screens"
titleEn: "Splash screens"
order: 14
legacy: "/dev/flutter/13_启动页"
hash: 9b24675c5f9afb4f56ebcd0239173584c2ae84831c919b36000aadfaacaf7f86
---

## Installing `flutter_native_splash`

Use the command:

```bash
flutter pub add flutter_native_splash
```

## Set the Launch Page

Add the following code to the `pubspec.yaml` file:

```yaml
flutter_native_splash:
  # 背景色
  color: "#ffffff"
  # 背景图片
  background_image: "assets/background.png"
  # 中心图片，这里应该存放App图标
  image: "assets/logo.png"
```


Finally, run the following command:

```bash
flutter pub get
flutter pub run flutter_native_splash:create
```