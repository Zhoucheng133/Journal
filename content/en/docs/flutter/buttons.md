---
title: "Buttons"
titleEn: "Buttons"
order: 31
hash: 4304485bd22ebec0c57eb13ed02d5c4de7c26f1ac00c738c5055222dd88ce6f6
---

## Button Types

|Button|Notes|
|-|-|
|TextButton|A plain text button|
|FilledButton|A button with a solid fill color|
|ElevatedButton|A button with both a solid fill and an elevated effect|
|IconButton|An icon button*|

*The `child` of an IconButton is still a Widget

## Modify Button Styles

### Modify Rounded Corners

```dart
return FilledButton(
  style: FilledButton.styleFrom(
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.only(
        topLeft: Radius.circular(10),
        bottomLeft: Radius.circular(10)
      )
    ),
    // 注意添加一些padding
    padding: EdgeInsets.symmetric(horizontal: 10, vertical: 5),
  ),
  // ...
);
```