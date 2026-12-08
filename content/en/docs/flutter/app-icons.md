---
title: "App icons"
titleEn: "App icons"
order: 11
legacy: "/dev/flutter/10_app图标"
hash: aedeb4508e65beabff359d0c43ba45f52342a23d27cca5f852e4af17820e3ea3
---

## Flutter Launcher Icons

This is a dependency that enables quick creation of icons across different platforms, eliminating the need to create them manually.

## Install Dependencies

Run the following command in your project's terminal:

```bash
flutter pub add flutter_launcher_icons
```

## Configure the Icon

Add the following code to your `pubspec.yaml` file:
```yaml
flutter_launcher_icons:
  android: "launcher_icon"
  ios: true
  image_path: "assets/icon/icon.png"    # 图标文件路径
  min_sdk_android: 21
  web:
    generate: true
    image_path: "path/to/image.png"     # 图标文件路径
    background_color: "#hexcode"
    theme_color: "#hexcode"
  windows:
    generate: true
    image_path: "path/to/image.png"     # 图标文件路径
    icon_size: 48
  macos:
    generate: true
    image_path: "path/to/image.png"     # 图标文件路径
```


Finally, run the following command:

```bash
flutter pub get
flutter pub run flutter_launcher_icons
```