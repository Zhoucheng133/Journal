---
title: "Accessing DOM Elements"
titleEn: "Accessing DOM elements"
order: 9
legacy: "/dev/vue/8_Accessing DOM Elements"
hash: 2576bbbc516e83bf830e16d4b8451226a47ecdd2326ab3f75069239c54dc8acc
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