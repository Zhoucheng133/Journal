---
title: "Functions"
titleEn: "Functions"
order: 6
hash: afbe8bf785f468975b0b04e97fc3544293e17a47ec9154fabd76a58185fb4f3a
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