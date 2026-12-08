---
title: initState and dispose
order: 22
legacy: /dev/flutter/21_initstate和dispose
sourceHash: cd96ed6e551b96fcd86690d3ad80397818ff83fdaea92be902e6b0a438c01d97
---

## initState

Initstate is usually used for this.`Widget`Operations performed at initialization in the following format:

```dart
@override
void initState(){
  // 注意添加这一行，一般放在第一行
  super.initState();

  // 执行其它操作
}
```

## dispose

Dispose is usually used for this.`Widget`Operations performed at the time of destruction, in the following format:

```dart
@override
void dispose() {
  // 执行其它操作

  // 注意添加这一行，一般放在最后一行
  super.dispose();
}
```

## Trigger Condition

Generally every creation.`Widget`It happens once in a while.`initState`Every time we destroy it.`Widget`It'll all start once.`dispose`

For example:

```dart
return Container(
  child: val==true ? childWidget1() : childWidget2()
)
```
When?`val`The initial value is`true`It's a time when it triggers.`childWidget1`It's...`initState()`  
When?`val`Value as`true`And become`false`It's a time when it triggers.`childWidget1`It's...`dispose()`and`childWidget2`It's...`initState()`

## Attention

If it's...`initState()`Created a listening device, for example`ever`Or...`.listener`，**Then it must be.`dispose()`Destroy it in the method, otherwise there will be repeated listening.**
