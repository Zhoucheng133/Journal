---
title: Tauri essentials
order: 1
legacy: /dev/tauri/1_常用
sourceHash: c2f55c85b3a1339feeafbf8bac52412bb9a314df9c12c473efd6e757efa43efb
---

## Fix WebView blank page

Yes.`tauri.config.json`Medium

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

Yes.`capabilities/default.json`Medium

```json
{
  "permissions": [
    "core:window:allow-show"  // 允许JS/TS控制显示窗口
  ]
}
```

Take the example of Vue on the initialised page

```ts
import { getCurrentWindow } from '@tauri-apps/api/window';
onMounted(async ()=>{
  const appWindow = getCurrentWindow()
  appWindow.show();
})
```
