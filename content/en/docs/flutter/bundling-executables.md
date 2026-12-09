---
title: "Bundled Binary Files"
titleEn: "Bundling executables"
order: 32
hash: 2bac7e8800a38af5f18cbd95a6299f7bf7b7a0947d370b07f13493d9fb4e471c
---

> [!NOTE]
> For desktop systems only; mobile platforms are not supported.

## For Windows Systems

Place the binary files in the `/windows` directory and edit `windows/runner/CMakeLists.txt`.

```
set(DLL_SOURCE_PATH "${CMAKE_CURRENT_SOURCE_DIR}/../<二进制文件>")

add_custom_command(
    TARGET ${BINARY_NAME} POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_if_different
        "${DLL_SOURCE_PATH}"
        "$<TARGET_FILE_DIR:${BINARY_NAME}>/<二进制文件>"
    COMMENT "Copy dll file"
)
```

## For macOS Systems

Open `macos/Runner.xcworkspace` using Xcode.

Add the copied files.

<img src="/content/dev/flutter/macos_embed.png" />

Where:

- Select `Executables` for `Destination`.
- To add binary files, select `Add Other`.
- Keep the default options when adding.

## Calling the Binary File

Here's how to obtain the path to this binary file:

```dart
import 'package:path/path.dart' as p;

String getExecutablePath(){
    return p.join(
        p.dirname(Platform.resolvedExecutable), 
        Platform.isWindows ? "ffmpeg.exe" : "ffmpeg"
    );
}
```