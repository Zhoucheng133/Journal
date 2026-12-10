---
title: "Network Requests"
order: 4
hash: 9ae5da5c6bbda723cae9ae50848e676d0a0a52d81e510b2a340b9b14e8add582
---

For JSON-formatted requests, you can directly use the code below:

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


> [!NOTE]
> New versions of Flutter disable network requests by default on macOS, so you need to enable them.

You need to add the following in `macos/Runner/Release.entitlements` and `macos/Runner/DebugProfile.entitlements`:

```entitlements
<key>com.apple.security.network.client</key>
<true/>
```