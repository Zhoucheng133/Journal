---
title: Buttons
order: 31
legacy: /dev/flutter/30_按钮
sourceHash: 66070488d66af6d161473ce74afc4f2d2f2d77453749ee8e9a95f7e0b3c0bf8f
---

## Button Type

|button|Remarks|
|-|-|
|TextButton|Plain Text Button|
|FilledButton|With Filled Buttons|
|ElevatedButton|Buttons with Filled and Stereo effect|
|IconButton|Icon button*|

* The icon button`child`Still Widget

## Modify button style

### Modify round corner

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
