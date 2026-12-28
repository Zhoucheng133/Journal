---
title: "Getting DOM Elements"
order: 9
hash: 6c7dd8cf248af252d9beead123c7b0169fab9c20fe7febb7fb92b945b60dbab4
---

```vue
<template>
  <div>
    <button @click="logElement">Log Element</button>
    <div ref="myElement">This is the element</div>
  </div>
</template>

<script setup>

import { ref } from 'vue';

// 注意，这里的变量名称应该和ref后面的命名相同
const myElement = ref(null);

// 注意，因为是通过ref获取到的变量，实际值应该加上.value
function logElement() {
  console.log(myElement.value);
}

</script>

```