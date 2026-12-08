---
title: "Custom Text Field"
titleEn: "Custom text fields"
order: 6
legacy: "/dev/flutter/5_自定义textfield"
hash: fd86d9948376899798049f3e6360712836a09a61dbe16353bcd41e869d9f9b75
---

## Border Settings

### Add Borders

```dart
TextField(
  decoration: InputDecoration(
    border: OutlineInputBorder(),
    labelText: '请输入内容',
  ),
)
```

### Border Color and Thickness When Setting Focus
```dart
return TextField(
  decoration: InputDecoration(
    enabledBorder: OutlineInputBorder(
      borderSide: BorderSide(color: Colors.grey, width: 1.0), // 未选中时的边框
    ),
    focusedBorder: OutlineInputBorder(
      borderSide: BorderSide(color: Colors.blue, width: 2.0), // 选中时的边框
    ),
    labelText: '请输入内容',
  ),
)
```

## Wrapping a `TextField` with a `Container`

```dart
return Container(
  decoration: BoxDecoration(
    
  ),
  child: Padding(
    padding: const EdgeInsets.all(10.0),
    child: TextField(
      // 添加输入框的Controller
      controller: newName,
      decoration: InputDecoration(
        border: OutlineInputBorder(borderSide: BorderSide.none),
      ),
      autocorrect: false,
      enableSuggestions: false,
    ),
  ),
);
```

## Setting the Text Size for a `TextField`

```dart
return Container(
  decoration: BoxDecoration(
    
  ),
  child: TextField(
    controller: inputController,
    style: TextStyle(
      fontSize: 14,
    )
  )
)
```

## Adding a Button to a `TextField`

```dart
TextField(
  controller: key,
  decoration: InputDecoration(
    suffixIcon: GestureDetector(
      onTap: (){
        // 点击操作
      },
      child: Container(
        // 按钮内容
        color: Colors.grey[100],
        child: Icon(
          Icons.clear,
          color: Colors.grey[400],
        ),
      ),
    )
  ),
),
```

## Disable Auto-Correction

```dart
TextField(
  controller: key,
  autocorrect: false,
  enableSuggestions: false,
),
```

## Input Completion Operation

Typically, this refers to pressing the Enter key on a mobile device.

```dart
TextField(
  controller: key,
  onEditingComplete: (){
    // 输入完成操作
  },
),
```

## Password Field

```dart
TextField(
  controller: key,
  obscureText: true;
),
```

## Input Content Settings

### Numeric Input Only

You can implement this using the NumberBox from the [FluentUI](https://pub.dev/packages/fluent_ui) package.

If you're using MaterialUI's TexField:

```dart
TextField(
  controller: key,
  inputFormatters: [
    FilteringTextInputFormatter.digitsOnly,
  ],
)
```


Alternatively, you can also achieve this by setting the soft keyboard mode:

```dart
TextField(
  // 如果需要小数点：
  // keyboardType: TextInputType.numberWithOptions(decimal: true),
  // 如果不需要：
  keyboardType: TextInputType.number,
  controller: key,
  inputFormatters: [
    FilteringTextInputFormatter.digitsOnly,
  ],
)
```

### Custom Filtering

```dart
TextField(
  controller: key,
  inputFormatters: [
    TextInputFormatter.withFunction((oldValue, newValue){
      // 需要有返回值，oldValue和newValue都是TextEditingController
      // 下面的示例，输入长度不得超过10个字符
      if(newVal.length>10){
        return oldValue;
      }
      return newValue;
    });
  ],
)