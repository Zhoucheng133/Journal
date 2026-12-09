---
title: "Splash screens"
titleEn: "Splash screens"
order: 14
hash: a71ec1ca7a04ecc351663f68f0e1ce809db044c0264b9432d1efeaacdf67f9ed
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