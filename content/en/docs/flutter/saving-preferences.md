---
title: "Save Settings"
titleEn: "Saving preferences"
order: 2
legacy: "/dev/flutter/1_保存设置"
hash: 1bbfa8687d2e473edf42ae2ba8e7f25482a7592a24a23bbc71dab19c55dfb8ef
---

## Importing Packages

You need to import `shared_preferences`:

  ```shell
  flutter pub add shared_preferences
  ```

## Writing Data

  ```dart
  final SharedPreferences prefs = await SharedPreferences.getInstance();
  
  // 写入一个整型
  await prefs.setInt('counter', 10);
  // 写入一个布尔类型
  await prefs.setBool('repeat', true);
  // 写入一个浮点类型
  await prefs.setDouble('decimal', 1.5);
  // 写入一个字符串类型
  await prefs.setString('action', 'Start');
  // 写入一个字符串类型的数组
  await prefs.setStringList('items', <String>['Earth', 'Moon', 'Sun']);
  ```

## Reading Data

  ```dart
  // 如果无法获取则会返回null
  // 获取一个整型
  final int? counter = prefs.getInt('counter');
  // 获取一个布尔类型
  final bool? repeat = prefs.getBool('repeat');
  // 获取一个浮点类型
  final double? decimal = prefs.getDouble('decimal');
  // 获取一个字符串类型
  final String? action = prefs.getString('action');
  // 获取一个字符串类型的数组
  final List<String>? items = prefs.getStringList('items');
  ```

## Remove Data

  ```dart
  // 移除数据
  await prefs.remove('counter');
  ```

## Clear All Storage

  ```dart
  await prefs.clear();
  ```