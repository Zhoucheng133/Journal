---
title: Custom text fields
order: 6
legacy: /dev/flutter/5_自定义textfield
sourceHash: fd86d9948376899798049f3e6360712836a09a61dbe16353bcd41e869d9f9b75
---

## Border Settings

### Add Border

```dart
TextField(
  decoration: InputDecoration(
    border: OutlineInputBorder(),
    labelText: '请输入内容',
  ),
)
```

### Thick colour of the border when setting focus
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

## Use`Container`Package`TextField`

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

## Settings`TextField`Chinese Text Size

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

## Add`TextField`Middle button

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

## Disable auto-correction

```dart
TextField(
  controller: key,
  autocorrect: false,
  enableSuggestions: false,
),
```

## Enter completed operation

Usually press back keys on the moving side

```dart
TextField(
  controller: key,
  onEditingComplete: (){
    // 输入完成操作
  },
),
```

## Password Box

```dart
TextField(
  controller: key,
  obscureText: true;
),
```

## Enter Content Settings

### Number input only

Available[FluentUI](https://pub.dev/packages/fluent_ui)NumberBox as a dependent

If using MaterialUI's Texfield:

```dart
TextField(
  controller: key,
  inputFormatters: [
    FilteringTextInputFormatter.digitsOnly,
  ],
)
```

Or you can set the keyboard mode:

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

### Custom Filter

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
