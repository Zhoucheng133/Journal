---
title: Images
order: 15
legacy: /dev/flutter/14_图片
sourceHash: 5058ebc04b2c81d1b939892c932a31b918a240be1a5c6ec84092f39722083c4d
---

## Add external pictures

Needed File`pubspec.yaml`, and add:

```yaml
flutter:
  assets:
  # 这里添加你的外部文件夹，这里以根目录/assets举例
  # 可以添加任何文件
    - assets/
```

## System Pictures

```dart
// 使用本地路径的图片
return Image.file(File(filePath));
```

## Assets Picture

```dart
// 使用assets配置目录下的图片
return Image.assets("/assets/xxx.jpg");
```

## Web Pictures

```dart
return Image.network("https://xxx.jpg");
```

### Add Load Animations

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

> **Hint**
> If the picture is large in size and quantity, direct display may lead to over-utilisation of memory

```dart
return Image.assets(
  "/assets/xxx.jpg",
  cacheWidth: /** 限制图片缓存的宽度 */,
  // 或者使用cacheHeight
);
```
