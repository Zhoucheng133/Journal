---
title: Publishing an app
order: 13
legacy: /dev/flutter/12_发布app
sourceHash: 1ded71b96bab2a16449c3785584d22a52b2f0a3f8d8ead089775d811dd6d6dda
---

## iOS

1. Installed directly in Release mode`iPhone`Let's go.
2. Use`Xcode`Published to`App Store`or by other means

## Android

1. Install directly on the device in Release mode
2. Generate with command`apk`Documents: 
   ```bash
   flutter build apk --split-per-abi
   ```
   To support all structures:
   ```bash
   flutter build apk
   # 这样生成的apk可能会大一些
   ```
## Windows

Generate by command: 

```bash
flutter build windows
```

## macOS

With command generation: 

```bash
flutter build macos
```

## Linux

Generate with command

```bash
flutter build linux
```
