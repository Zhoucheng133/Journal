---
title: Splash screens
order: 14
legacy: /dev/flutter/13_启动页
sourceHash: 9b24675c5f9afb4f56ebcd0239173584c2ae84831c919b36000aadfaacaf7f86
---

## Install`flutter_native_splash`

Use command

```bash
flutter pub add flutter_native_splash
```

## Set Start Page

In File`pubspec.yaml`Adds the code below

```yaml
flutter_native_splash:
  # 背景色
  color: "#ffffff"
  # 背景图片
  background_image: "assets/background.png"
  # 中心图片，这里应该存放App图标
  image: "assets/logo.png"
```

Finally, the following orders are carried out:

```bash
flutter pub get
flutter pub run flutter_native_splash:create
```
