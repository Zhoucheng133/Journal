---
title: "Publishing an app"
titleEn: "Publishing an app"
order: 13
hash: 6a179bde13b8beaf542c8cf75c1f6c564b926d5eb575f8f05843a87e383afc4c
---

## iOS

1. Install directly on an `iPhone` using Release mode
2. Publish to the `App Store` or via other methods using `Xcode`

## Android

1. Install directly on the device in Release mode
2. Use the command to generate the `apk` file:
   ```bash
   flutter build apk --split-per-abi
   ```

   To support all architectures:
   ```bash
   flutter build apk
   # 这样生成的apk可能会大一些
   ```

## Windows

Generated via command:

```bash
flutter build windows
```

## macOS

Use the following command to generate it:

```bash
flutter build macos
```

## Linux

Generated using a command

```bash
flutter build linux
```