---
title: Network requests
order: 4
legacy: /dev/flutter/3_网络请求
sourceHash: 70ba706a59ac1ee6fdea4a78330a447f035da5c6e230464e3dcfa1381f0c2bdf
---

If it's a JSON request, you can use the code below.

```dart
// 超时3秒会自动执行catch
// 你需要根据实际情况来确定返回值
Future<Map<String, dynamic>> httpRequest(String url, {int timeoutInSeconds = 3}) async {
  try {
    final response = await http.get(Uri.parse(url)).timeout(Duration(seconds: timeoutInSeconds));

    if (response.statusCode == 200) {
      String responseBody = utf8.decode(response.bodyBytes);
      Map<String, dynamic> data = json.decode(responseBody);
      return data;
    } else {
      Map<String, dynamic> data = {};
      throw Exception(data);
    }
  } on TimeoutException {
    // 请求超时处理逻辑
    Map<String, dynamic> data = {};
    return data;
  } catch (error) {
    // 其他错误处理逻辑
    Map<String, dynamic> data = {};
    return data;
  }
}
```

> **Attention.**
> The new version of Flutter defaulted on the MacOS platform to disable network requests, so you need to set it up.

You need to be in`macos/Runner/Release.entitlements`and`macos/Runner/DebugProfile.entitlements`Add

```entitlements
<key>com.apple.security.network.client</key>
<true/>
```
