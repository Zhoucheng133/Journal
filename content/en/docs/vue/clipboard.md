---
title: "Clipboard"
titleEn: "Clipboard"
order: 15
legacy: "/dev/vue/14_Clipboard"
hash: 9786e4c262bd09eec327c416c6fb2978698b9d58484bb1e59290816940e8050c
---

1. Install the `vue-clipboard3` dependency
2. Copy text like this:
```typescript
import useClipboard from 'vue-clipboard3';
const { toClipboard } = useClipboard();
toClipboard(/** 复制的文本内容 */);
```