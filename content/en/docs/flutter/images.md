---
title: "Images"
titleEn: "Images"
order: 15
legacy: "/dev/flutter/14_图片"
hash: 5058ebc04b2c81d1b939892c932a31b918a240be1a5c6ec84092f39722083c4d
---

## Adding External Images

You need to add the following to the `pubspec.yaml` file:

```yaml
flutter:
  assets:
  # 这里添加你的外部文件夹，这里以根目录/assets举例
  # 可以添加任何文件
    - assets/
```

## System Images

```dart
// 使用本地路径的图片
return Image.file(File(filePath));
```

## Assets Images

```dart
// 使用assets配置目录下的图片
return Image.assets("/assets/xxx.jpg");
```

## Network Images

```dart
return Image.network("https://xxx.jpg");
```

### Add a Loading Animation

```dart
return Image.network(
  "https://xxx.jpg",
  frameBuilder:(context, child, frame, wasSynchronouslyLoaded){
    if (wasSynchronouslyLoaded) {
      return child;
    }
    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 200),
      child: frame != null ? child : // 加载的内容，比如加载图片/骨架图
    );
  },
);
```

## Modify Cache Size

> **Tip**  
> If the images are large and numerous, displaying them directly may consume excessive memory.

```dart
return Image.assets(
  "/assets/xxx.jpg",
  cacheWidth: /** 限制图片缓存的宽度 */,
  // 或者使用cacheHeight
);
```