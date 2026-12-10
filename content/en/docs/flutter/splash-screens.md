---
title: "Home Page"
order: 14
hash: bb49e61ea90878272a93d79d127b3f06feaa640e2f3d359629c1b19d678d97bc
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