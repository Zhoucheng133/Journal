---
title: "Jotai"
titleEn: "Jotai"
order: 13
legacy: "/dev/react/13_jotai"
hash: a17c6b94def9564781ae75c97f8262589b07395e84ba930ae8905054516765da
---

## Installation

```bash
npm install jotai

# Using yarn

# yarn add jotai
```

## Usage

### Create an Atom

```ts
import { atom } from 'jotai';

export const countAtom = atom(0);
export const textAtom = atom('Hello Jotai');
```

### Usage within a Hook

> **Tip**
> Cannot be used outside of a Hook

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

### Using Outside a Hook

> **Tip**  
> It can also be used inside a Hook, provided that the variable is defined using `useAtom` or `useAtomValue`.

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