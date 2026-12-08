---
title: GetX
order: 5
legacy: /dev/flutter/4_getx
sourceHash: 18d90fd0332b60362fe22f1ad1848de050af158a515e0e58d3e4b6b41bfea4e9
---

GetX is here.`Flutter`to create a dependencies for global variables/auto-defined route/multilingual support

## Install

In the order line of the project:

```bash
flutter pub add get
```

## Variables

### Create Variable

**The recommendation is independent.`dart`File to create class for all global variables**

> [!warning]
> Note that this category definition needs to be added`extends GetxController`

```dart
import 'package:get/get.dart';
class Controller extends GetxController{
  // 注意在变量的最后添加".obs"用于实时检测变量变化
  RxString paraX="Hello world!".obs;
  RxList list=<String>[].obs;
}
```

### Used in Widget

> **Hint**
> For Africa`Map`Or...`List`Type GetX variable needs to be added`.value`  
> `Map`Or...`List`I don't need it.

#### General variables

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

See the list for details[List](/en/docs/flutter/lists/)

> [!warning]
> If...`Obx(()=>)`Error if you do not include any GetX variables

### Update Variables

#### General variable grant value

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

#### Map or List Variable Grant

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

### Listen Variables

Creates the following variables:
```dart
import 'package:get/get.dart';
class Controller extends GetxController{
  var paraX="Hello world!".obs;
}
```

Listen to variables in StatefulWidget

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
> If this Widget could be destroyed, it's important to destroy the wiretap while destroying it.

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
## Cross Widget Call

Call another Widget method in one Widget

Example:`B Widget`Call`A Widget`It's...`printHello()`Methodology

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

## Jump route path

GetX can jump fast to a certain route.

You need to fix it first.`MaterialApp`Yes.`GetMaterialApp`

```dart
return GetMaterialApp(
  home: // 页面内容
)
```

It's the way to jump.

```dart
Get.to(()=>newPage());
```

### Mixed route

GetX can achieve only a portion of the page is affected by route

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

When you jump, carry the id.
```dart
Get.toNamed("/settings", id: 1);
```

## Multilingualism

> **Important**
> You need to go first.[Localize](/en/docs/flutter/localization/)Localize in articles

### Basic use

You need to create a language first.`Map`Like this.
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

Yes.`main.dart`It's defined.

```dart
class MainTranslations extends Translations {
  @override
  Map<String, Map<String, String>> get keys => {
    'en_US': enUS,
    'zh_CN': zhCN,
  };
}
```

Yes.`GetMaterialApp`Use it.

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

Use of translation in Widget

```dart
return Text(
  'home'.tr
)
```

Update Language

```dart
var locale=Locale('en', 'US');
Get.updateLocale(locale);
```

### If you need to add a switch-over function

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

Initialize in main function

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final controller=Get.put(Controller());
  await controller.init();
  // ...其它
}
```

Yes.`GetMaterialApp`Add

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

### Language translation with variables

Use`@`Assemble a variable

```dart
// lang/zh_cn.dart
const Map<String, String> zhCN = {
  'totalPhotos': "共有 @count 张图片"
  // 其它内容
};
```

Use`.trParams`Organisation

```dart
return Text('totalPhotos'.trParams({'count': count }),)
```

## Global Context

Pass.`Get.context`You can get to root.`context`

> **Hint**
> The type of Get.context is`BuildContext?`, if you want to use it, you have to meet the root point.`GetMaterialApp`  
> If meeting the root is`GetMaterialApp`, it can be used like this.`Get.context!`Get the root.`context`

## Dark Mode Recognition

GetX can also determine if it's in dark mode.

- `Get.isDarkMode`: Maturel App is in dark mode (root node needs to be`GetMaterialApp`)
- `Get.isPlatformDarkMode`: Whether the system is in dark or not
