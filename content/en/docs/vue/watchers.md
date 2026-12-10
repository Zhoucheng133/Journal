---
title: "Listening Properties"
order: 8
hash: 8ce63a54675df71addf58d59c302e92bb915e7d0a80b8208b9b0a6c7832c7dbb
---

Similar to data listening in `Vue2`, you can also listen to data in `Vue3`.

Note that the data being listened to **must be a reactive variable**, meaning it must be created using either `ref` or `reactive`.

## Monitoring General Variables

```vue
<template>
  <div>{{ num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

// 注意导入ref和watch
import {ref, watch} from "vue";

let text1=ref(0);

// 函数
function changeNum(){
  text1.value+=1;
}

// 监听
// newVal: 新的值  oldVal: 旧的值
watch(sum, (newVal, oldVal)=>{

})

</script>
```

## Watched Objects

**If you define an Object using `reactive`, you can watch its variables in the same way as regular variables.**

Like in Vue 2, the default watcher does not monitor properties within an **Object defined with `ref`**. Therefore, simply modifying a key will **not trigger** the watcher.

To deeply watch an Object, you need to add additional parameters:

```vue
<script setup lang="ts">

import {ref, watch} from "vue";

var obj=ref({
  name: '张三',
  age: 20
})

function changeName(age){
  obj.value.age=age;
}

watch(obj, (newVal, oldVal){
  console.log("obj changed!");
}, {deep: true})

</script>
```


Similarly, as in Vue 2, if you only modify a specific property of an Object defined with `ref`, then `oldValue` and `newValue` will be identical.

## Stop Listening

```js
const stopWatch=watch(sum, (newVal, oldVal)=>{
  if(newVal>10){
    stopWatch();
  }
})
```