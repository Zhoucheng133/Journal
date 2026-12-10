---
title: 'Clipboard'
order: 15
hash: 2b2e72b8f13876fa4b95ac3c0979e01bc7a874ab0bcd26828a50b9f06043057a
---

1. Install the `vue-clipboard3` dependency
2. Copy text like this:
```typescript
import useClipboard from 'vue-clipboard3';
const { toClipboard } = useClipboard();
toClipboard(/** 复制的文本内容 */);
```