---
title: Functions
order: 6
legacy: /dev/vue/5_函数
sourceHash: 8b2252cef6382cbc561a222c837a22759b2850d1ac92c908010354d3d7f9549e
---

`Vue3`. The function is defined directly in`script`in the label, and can be used directly

```vue
<template>
  <button @click="showAltert">按钮</button>
</template>

<script setup lang='ts'>

function showAltert(){
  alert("Hello Vue3!");
}

</script>
```

Note, all variables and functions used in the function**I don't need it.**Use`Vue2`It's...`this`Pointer

```vue
<template>
  <div>{{ num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

import {ref} from "vue";

let text1=ref(0);
function changeNum(){
  text1.value+=1;
}

</script>

```
