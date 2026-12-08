---
title: "Commonly Used"
titleEn: "Tauri essentials"
order: 1
legacy: "/dev/tauri/1_CommonlyUsed"
hash: c2f55c85b3a1339feeafbf8bac52412bb9a314df9c12c473efd6e757efa43efb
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