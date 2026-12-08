---
title: "Hooks"
titleEn: "Hooks"
order: 12
legacy: "/dev/vue/11_hooks"
hash: 7f5e0c16ccfcb5bdee48eb3b33bbc889106947cdc4361e615c25fe2d0f8b9b8e
---

You can use external TypeScript or JavaScript

```vue
<template>
  <div>
    {{ num }}
    <button @click="add">测试按钮</button>
  </div>
</template>

<script setup lang="ts">
import useAdd from './hooks/useAdd';

let {num, add}=useAdd();

</script>

<style>
</style>
```


```ts
// useAdd.js
import { ref } from "vue";

export default function(){
  let num=ref(0);

  const add=()=>{
    num.value+=1;
  }

  return {num, add};
}
```