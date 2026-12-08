---
title: App icons
order: 11
legacy: /dev/flutter/10_app图标
sourceHash: aedeb4508e65beabff359d0c43ba45f52342a23d27cca5f852e4af17820e3ea3
---

## Flutter launcher icons

It's a step by which you can quickly create icons on different platforms and save yourself from creating icons.

## Installation Dependence

In the order line of the project:

```bash
flutter pub add flutter_launcher_icons
```

## Configure Icon

Yes.`pubspec.yaml`Add the following code to the file:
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

Finally, the following orders are carried out:

```bash
flutter pub get
flutter pub run flutter_launcher_icons
```
