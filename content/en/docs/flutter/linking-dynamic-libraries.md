---
title: "Linking dynamic libraries"
titleEn: "Linking dynamic libraries"
order: 29
legacy: "/dev/flutter/28_连接到动态库"
hash: e24cbf15f8f208d301bedabd97910c42210ad22205347a8bffb8d4b26f3eaeda
---

Note: The following examples primarily focus on dynamic libraries generated using Golang.

## Generating Dynamic Libraries

### Using C Language String Parameters

```go
// 你需要导入C
import "C"

// 在需要导出的动态库上添加export注解，注意export前面没有空格，函数名开头大写

//export Connect
func Connect(s1 *C.char, s2 *C.char) *C.char {
	gs1 := C.GoString(s1)
	gs2 := C.GoString(s2)

	return C.CString(gs1 + " " + gs2)
}
```

### Using Integers or Floating-Point Numbers

Types such as C.int or C.double can be used directly for calculations.

```go
//export Add
func Add(a C.int, b C.int) C.int {
  return a + b
}

// export Division
func Division(a C.double, b C.double) C.double {
	return a / b
}
```

### Return a struct or JSON

```go
//export GetData
func GetData(path *C.char) *C.char {
  // 假设getData返回的是一个自定义的struct
	data, _ := json.Marshal(getData(C.GoString(path)))
	return C.CString(string(data))
}
```

### Exporting the Dynamic Library

Export the dynamic library using the command below:
```bash

# macOS
go build -buildmode=c-shared -ldflags="-s -w" -o build/core.dylib

# Windows
go build -buildmode=c-shared -ldflags="-s -w" -o build/core.dll
```

## Packaging the Dynamic Library into the App

**For detailed instructions, see [Flutter-FFI-Template](https://github.com/Zhoucheng133/Flutter-FFI-Template).**

### Windows

Move the dynamic library to the `windows` directory, then add the following at the end of `windows/runner/CMakeLists.txt`.  
Note: Replace both instances with the DLL filename.

```
set(DLL_SOURCE_PATH "${CMAKE_CURRENT_SOURCE_DIR}/../<动态库名称>.dll")

add_custom_command(
    TARGET ${BINARY_NAME} POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_if_different
        "${DLL_SOURCE_PATH}"
        "$<TARGET_FILE_DIR:${BINARY_NAME}>/<动态库名称>.dll"
    COMMENT "Copy dll file"
)
```

### macOS

[Reference Documentation](https://docs.flutter.cn/platform-integration/macos/c-interop/)

### iOS

[Reference Documentation](https://docs.flutter.cn/platform-integration/ios/c-interop/)

### Android

[Reference Documentation](https://docs.flutter.cn/platform-integration/android/c-interop/)

## Connecting to Dynamic Libraries

### Storing Dynamic Libraries as Dart Functions

```dart
import 'dart:ffi';

// 定义类型，一个为动态库函数，一个为Dart函数，注意这两个类型完全不同
// 如果是返回字符串（指针）的函数则可以不区分
typedef AddDart = int Function(int, int);
typedef Add = Int Function(Int, Int);

// 如果是字符串可以这样只保留一个typedef
typedef CharSet=Pointer<Utf8> Function(Pointer<Utf8>);

// 绑定动态库
final dynamicLib=DynamicLibrary.open(Platform.isMacOS ? 'core.dylib' : 'core.dll');

// 绑定函数
final AddDart add=dynamicLib
.lookup<NativeFunction<Add>>('Add')
.asFunction();

// 如果是返回字符串的函数
final CharSet charSet=dynamicLib
.lookup<NativeFunction<CharSet>>('CharSet')
.asFunction();

```

## Run Functions

### Short-Duration Calls

```dart
// 如果不含字符串可以直接调用
final newNum=add(1, 2);

// 如果含有字符串
// 注意传递的参数和返回值都需要转换
// 注意释放指针

final charPtr="Hello World!!!".toNativeUtf8();
final String data=charSet(charPtr).toDartString();
malloc.free(charPtr);
```

### await Calls

You can use `await` for asynchronous execution.

```dart
static void isolateFunction(List params){
  final dynamicLib=DynamicLibrary.open(Platform.isMacOS ? 'core.dylib' : 'core.dll');
  final AddDart add=dynamicLib
  .lookup<NativeFunction<Add>>('Add')
  .asFunction();

  add(params[0], params[1]);
}

await compute(isolateFunction, [param1, param2]);
```

### Continuous Operation

Prevent program freezes during execution

```dart
static void isolateFunction(List params){
  final dynamicLib=DynamicLibrary.open(Platform.isMacOS ? 'lib.dylib' : 'lib.dll');
  final AddDart add=dynamicLib
  .lookup<NativeFunction<Add>>('Add')
  .asFunction();

  add(params[0], params[1]);
}

// 注意这里如果使用compute会导致一直等待isolateFunction结束运行
await Isolate.spawn(isolateFunction, [param1, param2]);
```

### Strings as Arguments

> [!warning]
> If `.toNativeUtf8()` is used within `isolate` or `compute`, an assertion will be made for this argument.

```dart
static void isolateFunction(List params){
  final dynamicLib=DynamicLibrary.open(Platform.isMacOS ? 'core.dylib' : 'core.dll');
  final ConcatDart add=dynamicLib
  .lookup<NativeFunction<Concat>>('Concat')
  .asFunction();

  // 注意在这里断言类型
  final param1Ptr = (params[0] as String).toNativeUtf8();
  final param2Ptr = (params[1] as String).toNativeUtf8();

  add(param1Ptr, param2Ptr);

  // 注意释放指针
  malloc.free(param1Ptr);
  malloc.free(param2Ptr);
}

await compute(isolateFunction, [param1, param2]);
```