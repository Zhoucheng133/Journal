---
title: "Functions"
titleEn: "Functions"
order: 6
legacy: "/dev/vue/5_functions"
hash: 8b2252cef6382cbc561a222c837a22759b2850d1ac92c908010354d3d7f9549e
---

Functions in `Vue3` are defined directly within the `<script>` tag and can be used immediately.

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


Note that all variables and functions used within a function **do not** require the use of the `this` pointer as in `Vue2`.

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