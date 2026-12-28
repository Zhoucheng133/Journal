---
title: "Buttons"
order: 31
hash: b01e210cd2d2c8b5b11c9740ccda5ce458760ce32077e6dcfca209c1a7a731f0
---

## Button Types

|Button|Notes|
|-|-|
|TextButton|A plain text button|
|FilledButton|A button with a fill color|
|ElevatedButton|A button with both a fill color and elevation effect|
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