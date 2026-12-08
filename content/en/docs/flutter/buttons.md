---
title: "Buttons"
titleEn: "Buttons"
order: 31
legacy: "/dev/flutter/30_buttons"
hash: 66070488d66af6d161473ce74afc4f2d2f2d77453749ee8e9a95f7e0b3c0bf8f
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