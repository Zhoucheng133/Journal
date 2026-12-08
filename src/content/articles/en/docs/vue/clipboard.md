---
title: Clipboard
order: 15
legacy: /dev/vue/14_剪贴板
sourceHash: 9786e4c262bd09eec327c416c6fb2978698b9d58484bb1e59290816940e8050c
---

1. Install`vue-clipboard3`Dependency
2. Copying text this way:
```typescript
import useClipboard from 'vue-clipboard3';
const { toClipboard } = useClipboard();
toClipboard(/** 复制的文本内容 */);
```
