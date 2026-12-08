---
title: Bundling executables
order: 32
legacy: /dev/flutter/31_内嵌二进制文件
sourceHash: 0d1eb261259921f97d4a2f33dec0b70db9316041901dc592dce8d0d57f8696b4
---

> **Hint**
> Only for desktop systems, no move-end support

## For Windows

Place Binary File`/windows`Under Directory, Edit`windows/runner/CMakeLists.txt`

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

## For the MacOS system

Use`Xcode`Open`macos/Runner.xcworkspace`

Add Copy File

<img src="/media/articles/dev/flutter/assets/macos_embed.png" />

of which

- `Destination`Selection`Excutables`
- Add binary file, select`Add Other`
- Keep Default Options Add

## Call Binary File

Path to this binary file:

```dart
import 'package:path/path.dart' as p;

String getExecutablePath(){
    return p.join(
        p.dirname(Platform.resolvedExecutable), 
        Platform.isWindows ? "ffmpeg.exe" : "ffmpeg"
    );
}
```
