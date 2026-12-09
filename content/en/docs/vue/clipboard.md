---
title: "Clipboard"
titleEn: "Clipboard"
order: 15
hash: 1472e67043feb7de6b173aba77b20b4949fa537c18ddf68688f029cd9a58a40c
---

1. Install the `vue-clipboard3` dependency
2. Copy text like this:
```typescript
import useClipboard from 'vue-clipboard3';
const { toClipboard } = useClipboard();
toClipboard(/** 复制的文本内容 */);
```