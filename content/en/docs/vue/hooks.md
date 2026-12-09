---
title: "Hooks"
titleEn: "Hooks"
order: 12
hash: 2d316079737ceb6b6a178a4885f12da2115ec12e6d9230cded74318410d1a535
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