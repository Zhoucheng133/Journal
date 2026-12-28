---
title: "Jotai"
order: 13
hash: cf1749eeeba26c00c2cec9d2a78d1a2c66a8ca928b0ca23f44ef29121128b8a6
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

### Usage Within a Hook

> [!NOTE]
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

### Usage Outside a Hook

> [!NOTE]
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