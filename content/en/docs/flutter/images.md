---
title: "Images"
order: 15
hash: 03d9b30a1e728da6c7a5c3aa0878237ba72c40e6b143a49819c17e552c4a1c9a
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

> [!NOTE]
> If the images are large and numerous, displaying them directly may consume excessive memory.

```dart
return Image.assets(
  "/assets/xxx.jpg",
  cacheWidth: /** 限制图片缓存的宽度 */,
  // 或者使用cacheHeight
);
```