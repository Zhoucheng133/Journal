---
title: "Container Styling"
titleEn: "Styling a Container"
order: 7
legacy: "/dev/flutter/6_containerStyling"
hash: 517eb5b29ad76a1f9936d7f4fc7cac23b273a5d567ac7628af27470c715660b4
---

## Colors

```dart
return Container{
  // 红色
  color: Colors.red,
  // 或者自定义RGB色彩
  // color: Color.fromARGB(255, 123, 123, 123),
};
```

> [!warning]
> Note: Do not use it like this.

```dart
return Container{
  color: Colors.red,
  decoration: BoxDecoration{
    // 其它代码
  }
};
```


If you need `decoration`, use it like this:

```dart
return Container{
  decoration: BoxDecoration{
    color: Colors.red,
    // 其它样式
  }
};
```

## Gradient Colors

```dart
retrun Container(
  decoration: BoxDecoration{
    gradient: LinearGradient(
      // 开始的位置
      begin: Alignment.topLeft,
      // 结束为止
      end: Alignment.bottomRight,
      // 关键点
      stops: [0.0, 1.0],
      // 颜色
      colors: [Colors.red, Color.fromARGB(255, 255, 154, 147)]
    )
    // 其它代码
  }
)
```


Note that the number of colors and the number of key points must be the same, i.e., `stops.length == colors.length`.

## Shadows

```dart
return Container(
  decoration: BoxDecoration{
    boxShadow: [
      BoxShadow(
        // 颜色
        color: Colors.grey.withOpacity(0.1),
        // 阴影半径
        spreadRadius: 1,
        // 模糊半径
        blurRadius: 5,
      ),
    ]
  }
);
```

## Rounded Corners

```dart
return Container(
  decoration: BoxDecoration{
    // 圆角10
    borderRadius: BorderRadius.circular(10),
  }
);
```

## Borders
```dart
return Container(
  decoration: BoxDecoration{
    // 全部的边框红色，宽度为1
    border: Border.all(
      color: Colors.red,
      width: 1.0,
    ),
  }
);
```


You can also use it like this:

```dart
Container(
  border: Border(
    // 顶部边框
    top: BorderSide(
      color: Colors.red,
      width: 1.0,
    ),
    // 底部边框
    bottom: BorderSide(
      color: Colors.blue,
      width: 1.0,
    ),
  ),
);
```

## A Container with an Image

```dart
return Container(
  decoration: BoxDecoration(
    image: DecorationImage(
      image: const AssetImage("assets/image.jpg")
    )
  )
);
```

## Containers That Require Transition Animations

You can use `AnimatedContainer` instead of `Container` to create a `Container` with transition animations.

For example, transitioning between colors:
```dart

// 将Color作为属性传入AnimatedContainer
Color containerColor=Colors.red;

return AnimatedContainer(
  // 注意，必要的属性Duration，标识变换过渡时间
  duration: const Duration(milliseconds: 200)
  width: 100,
  height: 100,
  color: containerColor,
);
```


This way, when you modify the `containerColor` variable, the `Container` will display a color transition effect.

## Clicking the Ripples Effect

```dart
// 注意，外层不要使用纯色的内容
return Ink(
  decoration: BoxDecoration(
    color: /** 背景颜色（如果需要） */,
    borderRadius: /** 圆角（如果需要） */,
  ),
  child: InkWell(
    onTap: (){
      // 点击操作
    },
    child: Container(
      // 注意，Container的样式在Ink的decoration中
      height: /** 高度（如果需要） */,
      width: /** 宽度（如果需要） */,
      child: // Container内容
    )
  )
);
```