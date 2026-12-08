---
title: Composables
order: 10
legacy: /dev/vue/9_组合式函数
sourceHash: 8ba2ae3b8ffb3869f1725b61b85977727c64ad850dd4b73093cef43186016c2e
---

A combustible logical code

```vue
<template>Mouse position is at: {{ x }}, {{ y }}</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const x = ref(0)
const y = ref(0)

function update(event) {
  x.value = event.pageX
  y.value = event.pageY
}

onMounted(() => window.addEventListener('mousemove', update))
onUnmounted(() => window.removeEventListener('mousemove', update))
</script>
```

In the above-mentioned code, if you want to duplicate a mouse position, you can store it with a combo function

```js
// 新建的mouse.js文件
import { ref, onMounted, onUnmounted } from 'vue'

// 按照惯例，组合式函数名以“use”开头
export function useMouse() {
  // 被组合式函数封装和管理的状态
  const x = ref(0)
  const y = ref(0)

  // 组合式函数可以随时更改其状态。
  function update(event) {
    x.value = event.pageX
    y.value = event.pageY
  }
  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  // 注意返回值
  return { x, y }
}
```

You can call this function directly if you use it in the Vue file.

```vue
<template>Mouse position is at: {{ x }}, {{ y }}</template>

<script setup>
import { useMouse } from './mouse.js'

const { x, y } = useMouse()
</script>
```
