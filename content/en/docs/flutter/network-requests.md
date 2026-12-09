---
title: "Network requests"
titleEn: "Network requests"
order: 4
hash: 8072a4613b5a2deb3a48372ee077c9bf8676766fc798b7665ee62c3c29a166a5
---

If the request is in JSON format, you can directly use the code below:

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
> The new version of Flutter disables network requests by default on macOS, so you need to enable them.

You need to add the following to `macos/Runner/Release.entitlements` and `macos/Runner/DebugProfile.entitlements`:

```entitlements
<key>com.apple.security.network.client</key>
<true/>
```