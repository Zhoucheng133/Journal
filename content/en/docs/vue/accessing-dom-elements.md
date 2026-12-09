---
title: "Accessing DOM elements"
titleEn: "Accessing DOM elements"
order: 9
hash: 320027f5c0866ce34946f56d1874f4060ab7150d049af3ba661245521820f2e9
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