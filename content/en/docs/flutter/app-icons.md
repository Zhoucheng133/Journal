---
title: "App Icons"
titleEn: "App icons"
order: 11
hash: 6aee5e81a2dc63bb67d0a2cc0ad188135d55c21998615b2f9973a003a3e0c6fa
---

## Flutter Launcher Icons

This dependency enables quick creation of icons across different platforms, eliminating the need to create them manually.

## Install Dependencies

Run the following in your project's command line:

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