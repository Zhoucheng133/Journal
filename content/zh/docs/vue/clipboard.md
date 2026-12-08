---
title: "剪贴板"
titleEn: "Clipboard"
order: 15
legacy: "/dev/vue/14_剪贴板"
---

1. 安装`vue-clipboard3`依赖
2. 这样复制文本：
```typescript
import useClipboard from 'vue-clipboard3';
const { toClipboard } = useClipboard();
toClipboard(/** 复制的文本内容 */);
```
