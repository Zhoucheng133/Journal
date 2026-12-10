---
title: "Hooks"
order: 12
hash: 09f04cf82d0efbb68d426375e99d48f36123e2e3bfa0dc2baa18aef736fa9957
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