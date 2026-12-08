---
title: "Nested Widget"
titleEn: "Nesting widgets"
order: 19
legacy: "/dev/flutter/18_嵌套widget"
hash: d200418f6cb681e83c038aa24c0ad1f9c8c6f1bd3f1b771d75ac9c2ff351df6d
---

For easy access at any time, you can call one Widget from another Widget.

## Basic Usage

Parent Widget

```dart
class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        childContent(),
        childContent(),
      ]
    );
  }
}
```


Child Widget

```dart
class childContent extends StatefulWidget {
  const childContent({super.key});

  @override
  State<childContent> createState() => _childContentState();
}

class _childContentState extends State<childContent> {
  @override
  Widget build(BuildContext context) {
    return Text("Hello World!");
  }
}
```

## Passing Parameters

Parent Widget

```dart
class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        childContent(msg: "Hello"),
        childContent(msg: "World!"),
      ]
    );
  }
}
```


Child Widget

```dart
class childContent extends StatefulWidget {
  final String msg;

  const childContent({super.key, required this.msg});

  @override
  State<childContent> createState() => _childContentState();
}

class _childContentState extends State<childContent> {
  @override
  Widget build(BuildContext context) {
    // 注意调用参数时候添加widget
    return Text(widget.msg);
  }
}
```

## Passing Optional Parameters

Parent Widget

```dart
class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        childContent(),
        childContent(msg: "World!"),
      ]
    );
  }
}
```


Child Widget

```dart
class childContent extends StatefulWidget {
  final String msg;

  const childContent({super.key, this.msg = "Hello"});

  @override
  State<childContent> createState() => _childContentState();
}

class _childContentState extends State<childContent> {
  @override
  Widget build(BuildContext context) {
    // 默认为"Hello"
    return Text(widget.msg);
  }
}
```

## Passing Callback Functions

Parent Widget

```dart
class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {

  void fun(){
    print("Hello world!");
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        childContent(functionCallBack: () => fun()),
        childContent(functionCallBack: () => fun()),
        // 或者可以直接这样使用:
        // childContent(functionCallBack: fun),
      ]
    );
  }
}
```


Child Widget

```dart
class childContent extends StatefulWidget {
  final VoidCallback functionCallBack;

  const childContent({super.key, required this.functionCallBack});

  @override
  State<childContent> createState() => _childContentState();
}

class _childContentState extends State<childContent> {
  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: () => widget.functionCallBack(),
      child: Text("按钮"),
    );
  }
}
```

> [!warning]
> When using a `VoidCallback`-type callback function, **no** parameters can be added.

## Callback Functions with Parameters

Parent Widget

```dart
class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {

  void fun(val){
    print(val);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        childContent(functionCallBack: (val) => fun(val)),
        childContent(functionCallBack: (val) => fun(val)),
        // 或者可以直接这样使用:
        // childContent(functionCallBack: fun),
      ]
    );
  }
}
```


Child Widget

```dart
class childContent extends StatefulWidget {
  final ValueChanged functionCallBack;

  const childContent({super.key, required this.functionCallBack});

  @override
  State<childContent> createState() => _childContentState();
}

class _childContentState extends State<childContent> {
  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: () => widget.functionCallBack("Hello!"),
      child: Text("按钮"),
    );
  }
}
```


> **Tip**
> A `VoidCallback`-type callback function can only accept **one parameter**. If you need to pass multiple parameters, you can package them into a `Map` and pass that instead:

```dart
void callBackFunction(){
  var val={
    msg: "Hello world!",
    code: 0,
  };
  widget.functionCallBack(val);
}
```