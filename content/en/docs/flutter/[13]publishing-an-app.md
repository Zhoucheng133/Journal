---
title: "Release App"
order: 13
hash: d133aedfaea343a695064b7acc4fc881f7af491300648440a60bbde28e3da5e9
---

## iOS

1. Install directly on an `iPhone` using Release mode
2. Publish to the `App Store` or use other distribution methods via `Xcode`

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