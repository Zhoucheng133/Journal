---
title: "initState and dispose"
titleEn: "initState and dispose"
order: 22
legacy: "/dev/flutter/21_initstate和dispose"
hash: cd96ed6e551b96fcd86690d3ad80397818ff83fdaea92be902e6b0a438c01d97
---

## initState

The `initState` method is typically used to perform operations when this `Widget` is initialized, as shown in the following format:

```dart
@override
void initState(){
  // 注意添加这一行，一般放在第一行
  super.initState();

  // 执行其它操作
}
```

## dispose

The `dispose` method is generally used for operations to be executed when this `Widget` is destroyed, in the following format:

```dart
@override
void dispose() {
  // 执行其它操作

  // 注意添加这一行，一般放在最后一行
  super.dispose();
}
```

## Trigger Conditions

Generally, `initState` is triggered every time a `Widget` is created, and `dispose` is triggered every time a `Widget` is destroyed.

For example, consider the following scenario:

```dart
return Container(
  child: val==true ? childWidget1() : childWidget2()
)
```

When `val` is initially set to `true`, `childWidget1`'s `initState()` will be triggered once.  
When `val` changes from `true` to `false`, `childWidget1`'s `dispose()` and `childWidget2`'s `initState()` will be triggered.

## Notes

If you create listeners in `initState()`, such as `ever` or `.listener`, **you must destroy them in the `dispose()` method; otherwise, duplicate listening events may occur.**