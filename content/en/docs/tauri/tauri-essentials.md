---
title: "Commonly Used"
titleEn: "Tauri essentials"
order: 1
hash: d58ccfffed8c3c3ccd308bc01600999d31f3b55ed4c8f68c6b1612226d00e283
---

## Fixing WebView Blank Pages

In `tauri.config.json`:

```json
{
  "app": {
    "windows": [
      {
        "visible": false  // 设置不可见
      }
    ],
  }
}
```


In `capabilities/default.json`:

```json
{
  "permissions": [
    "core:window:allow-show"  // 允许JS/TS控制显示窗口
  ]
}
```


When initializing the page, using Vue as an example:

```ts
import { getCurrentWindow } from '@tauri-apps/api/window';
onMounted(async ()=>{
  const appWindow = getCurrentWindow()
  appWindow.show();
})
```