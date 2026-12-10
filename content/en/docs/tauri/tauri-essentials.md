---
title: "Commonly Used"
order: 1
hash: 9b6b136e7f22c6d72b0964424fa483364cc17a50b3a4a624a2fdda96ca9e2e89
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