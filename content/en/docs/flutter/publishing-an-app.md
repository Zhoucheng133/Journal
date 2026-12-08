---
title: "Publishing an App"
titleEn: "Publishing an App"
order: 13
legacy: "/dev/flutter/12_Publish App"
hash: 1ded71b96bab2a16449c3785584d22a52b2f0a3f8d8ead089775d811dd6d6dda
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