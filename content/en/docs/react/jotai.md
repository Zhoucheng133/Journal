---
title: Jotai
order: 13
legacy: /dev/react/13_jotai
sourceHash: a17c6b94def9564781ae75c97f8262589b07395e84ba930ae8905054516765da
---

## Install

```bash
npm install jotai
# 如果使用yarn
# yarn add jotai
```

## Use

### Create an Atom

```ts
import { atom } from 'jotai';

export const countAtom = atom(0);
export const textAtom = atom('Hello Jotai');
```

### Used in Hook

> **Hint**
> Can not be used outside Hook

```tsx
import React from 'react';
import { useAtom } from 'jotai';
import { countAtom } from './store';

export function Counter() {
  const [count, setCount] = useAtom(countAtom);

  return (
    <div>
      <p>当前计数: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>加 1</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  );
}
```

### Used outside Hook

> **Hint**
> It can be used in Hook if this variable must be used`useAtom`Or...`useAtomValue`Definitions

```tsx
import { getDefaultStore } from 'jotai';
import { countAtom } from './store';

const store = getDefaultStore();

export function logCount() {
  const count = store.get(countAtom);
  console.log(count);
}

export function setCount(count: number) {
  store.set(countAtom, count);
}
```
