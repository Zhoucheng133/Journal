---
title: "GetX"
titleEn: "GetX"
order: 5
legacy: "/dev/flutter/4_getx"
hash: 18d90fd0332b60362fe22f1ad1848de050af158a515e0e58d3e4b6b41bfea4e9
---

GetX is a dependency in `Flutter` for implementing features such as global variables, custom routing, and multilingual support.

## Installation

Run this in your project's command line:

```bash
flutter pub add get
```

## Variables

### Creating Variables

**It is recommended to create a class for all global variables in a separate `dart` file.**

> [!warning]
> Note that this class definition needs to include `extends GetxController`.

```dart
import 'package:get/get.dart';
class Controller extends GetxController{
  // 注意在变量的最后添加".obs"用于实时检测变量变化
  RxString paraX="Hello world!".obs;
  RxList list=<String>[].obs;
}
```

### Using in Widgets

> **Tip**
> For GetX variables that are not of type `Map` or `List`, you need to add `.value`.  
> This is not required for `Map` or `List` types.

#### General Variables

```dart
import 'package:get/get.dart';
import 'package:para.dart';
class MyApp extends StatefulWidget{
  // 获取变量
  final Controller c = Get.put(Controller());
  // 你可以给这个实例化的Controller添加一个Tag，有什么用后面有讲到
  // final Controller c=Get.put(Controller(), tag="initVal");
  @override
  Widget build(BuildContext context){
    return Center(
      child: Obx(()=>{
        Text(
          c.paraX.value
        )
      })
    )
  }
}
```

#### Map or List Variables

```dart
import 'package:get/get.dart';
// 别忘了导入全局变量的文件
import 'package:para.dart';
// 可以使用StatefulWidget
class MyApp extends StatefulWidget{
  // 获取变量
  final Controller c = Get.put(Controller());
  @override
  Widget build(BuildContext context){
    return ListView.builder(
      itemCount: c.list.length,
      itemBuilder: (BuildContext context, int index) => Text(c.list[index])
    )
  }
}
```


For detailed usage of lists, see [Lists](/zh/docs/flutter/lists/).

> [!warning]
> An error will occur if `Obx(()=>)` does not contain any GetX variables.

### Update Variables

#### General Variable Assignment

```dart
import 'package:get/get.dart';
import 'package:para.dart';
class MyApp extends StatefulWidget{
  final Controller c = Get.put(Controller());
  @override
  Widget build(BuildContext context){
    return Center(
      child: TextButton(
        onPressed: (){
          // 直接赋值更新变量
          c.paraX.value="Hello, Flutter!"
        },
        child: Text("按钮")
      )
    )
  }
}
```

#### Assigning Values to Map or List Variables

```dart
import 'package:get/get.dart';
import 'package:para.dart';
class MyApp extends StatefulWidget{
  final Controller c = Get.put(Controller());
  @override
  Widget build(BuildContext context){
    return Center(
      child: TextButton(
        onPressed: (){
          // 不需要使用.value
          c.list[1]="hello";
          c.list[2]="world!";
          // 需要在之后刷新这个变量
          c.list.refresh();
        },
        child: Text("按钮")
      )
    )
  }
}
```

### Listening to Variables

The variables created are as follows:
```dart
import 'package:get/get.dart';
class Controller extends GetxController{
  var paraX="Hello world!".obs;
}
```


Listening to variables in a StatefulWidget

```dart
import 'package:get/get.dart';
import 'package:para.dart';
class MyApp extends StatefulWidget{
  final Controller c = Get.put(Controller());

  @override
  void initState() {
    super.initState();
    // ever([arg],(callback){})
    ever(c.paraX, (callback) {
      // 如果发生了更新，会执行这里的函数 //[!code ++]
    });
  }

  @override
  Widget build(BuildContext context){
    return //...
  }
}
```


> [!warning]
> If this Widget might be disposed, ensure that the listener is also disposed at the same time.

```dart
import 'package:get/get.dart';
import 'package:para.dart';
class MyApp extends StatefulWidget{
  final Controller c = Get.put(Controller());

  // 注意变量类型
  late Worker listener;

  @override
  void initState() {
    super.initState();
    listener = ever(c.paraX, (callback) {
      // 监听函数
    });
  }

  @override
  void dispose() {
    super.dispose();
    // 注意销毁监听
    listener.dispose();
  }

  @override
  Widget build(BuildContext context){
    return //...
  }
}
```

## Cross-Widget Calls

Calling a method of one Widget from another Widget

The example below shows how `B Widget` calls the `printHello()` method of `A Widget`.

```dart
// Controller
class Controller extends GetxController{
  var word='hello Flutter'.obs;
  
  void printHello(){
    print(word.value);
  }
}

// A Widget
class A extends StatefulWidget{
  // 如果只调用一次，可以忽略tag属性，这个属性用于防止调用多次导致无法区分
  final Controller c = Get.put(Controller(), tag="controller");
  return // ...其他内容
}

// B Widget
class B extends StatefulWidget{
  return FilledButton(
    onPressed: (){
      // 注意，可能会遇到找不到的情况（如果有），因此使用try-catch
      try{
        // 如果只调用一次，可以忽略tag属性，同上
        final Controller c = Get.find(tag="controller");
        c.printHello();
      }catch(_){}
    },
    child: Text(
      chid: 'printHello()'
    )
  );
}
```

## Navigation Routing

GetX allows you to quickly navigate to a specific route.

You first need to change `MaterialApp` to `GetMaterialApp`.

```dart
return GetMaterialApp(
  home: // 页面内容
)
```


To navigate routes like this:

```dart
Get.to(()=>newPage());
```

### Hybrid Routing

GetX allows only a portion of the page content to be affected by routing.

```dart
return Navigator(
  // 注意添加一个key
  key: Get.nestedKey(1),
  initialRoute: '/home',
  onGenerateRoute: (settings) {
    switch (settings.name) {
      case "/home":
        return GetPageRoute(page: () => const HomeView());
      case "/settings":
        return GetPageRoute(page: () => const SettingsView());
      // ... 添加更多路由
    }
    return null;
  },
),
```


Ensure that the ID is carried over during navigation.
```dart
Get.toNamed("/settings", id: 1);
```

## Multilingual Support

> **Important**
> You must first set up localization in the [Localization](/zh/docs/flutter/localization/) article.

### Basic Usage

First, you need to create a language `Map`, like this:
```dart
// lang/zh_cn.dart
const Map<String, String> zhCN = {
  'home': '主页',
  'settings': '设置'
  // 其它内容
};
```


```dart
// lang/en_us.dart
const Map<String, String> enUS = {
  'home': 'Home',
  'settings': 'Settings'
  // 其它内容
};
```


Define it in `main.dart`:

```dart
class MainTranslations extends Translations {
  @override
  Map<String, Map<String, String>> get keys => {
    'en_US': enUS,
    'zh_CN': zhCN,
  };
}
```


Use it in `GetMaterialApp`:

```dart
return GetMaterialApp(
  // 在这里调用
  translations: MainTranslations(),
  localizationsDelegates: const [
    GlobalMaterialLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
    GlobalCupertinoLocalizations.delegate
  ],
  // 默认语言(这里使用的系统语言)
  locale: Get.deviceLocale
  supportedLocales: const [
    Locale('en', 'US'),
    Locale('zh', 'CN'),
  ],
  // 没有匹配支持语言的回退语言
  fallbackLocale: Locale('en', 'US'),
)
```


Use translations in Widgets:

```dart
return Text(
  'home'.tr
)
```


Update the language:

```dart
var locale=Locale('en', 'US');
Get.updateLocale(locale);
```

### To Add a Language Switching Feature

```dart
// 自定义的语言类
class LanguageType{
  String name;    // 语言名称
  Locale locale;  // 语言

  LanguageType(this.name, this.locale);
}

// 语言列表
List<LanguageType> get supportedLocales => [
  LanguageType("English", Locale("en", "US")),
  LanguageType("简体中文", Locale("zh", "CN")),
  LanguageType("繁體中文", Locale("zh", "TW")),
];

class Controller extends GetxController{
  // 当前语言
  Rx<LanguageType> lang=Rx(supportedLocales[0]);

  late SharedPreferences prefs;

  // 初始化语言
  Future<void> init() async {
    prefs=await SharedPreferences.getInstance();

    int? langIndex=prefs.getInt("langIndex");

    if(langIndex==null){
      final deviceLocale=PlatformDispatcher.instance.locale;  // 获取设备语言
      final local=Locale(deviceLocale.languageCode, deviceLocale.countryCode);
      int index=supportedLocales.indexWhere((element) => element.locale==local);
      if(index!=-1){
        lang.value=supportedLocales[index];
        lang.refresh();
      }
    }else{
      lang.value=supportedLocales[langIndex];
    }
  }

  // 切换语言
  void changeLanguage(int index){
    lang.value=supportedLocales[index];
    prefs.setInt("langIndex", index);
    lang.refresh();
    Get.updateLocale(lang.value.locale);
  }
}

```


Initialize in the main function:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final controller=Get.put(Controller());
  await controller.init();
  // ...其它
}
```


Add to `GetMaterialApp`:

```dart
return Obx(()=>
  GetMaterialApp(
    translations: MainTranslations(),
    locale: controller.lang.value.locale,
    debugShowCheckedModeBanner: false,
    localizationsDelegates: [
      GlobalMaterialLocalizations.delegate,
      GlobalWidgetsLocalizations.delegate,
      GlobalCupertinoLocalizations.delegate
    ],
    supportedLocales: supportedLocales.map((item)=>item.locale).toList(),
    fallbackLocale: Locale('en', 'US'),
    // 其它内容
  )
);
```

### Language Translation with Variables

Use `@` to represent a variable.

```dart
// lang/zh_cn.dart
const Map<String, String> zhCN = {
  'totalPhotos': "共有 @count 张图片"
  // 其它内容
};
```


Use `.trParams` to represent:

```dart
return Text('totalPhotos'.trParams({'count': count }),)
```

## Global Context

You can retrieve the root `context` using `Get.context`.

> **Tip**  
> The type of `Get.context` is `BuildContext?`. To use it, the root node must be a `GetMaterialApp`.  
> If the root node is indeed a `GetMaterialApp`, you can obtain the root `context` by using `Get.context!`.

## Dark Mode Detection

GetX can also determine whether the current mode is dark.

- `Get.isDarkMode`: Whether the Material App is in dark mode (the root node must be a `GetMaterialApp`)
- `Get.isPlatformDarkMode`: Whether the system is in dark mode