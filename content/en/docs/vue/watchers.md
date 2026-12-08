---
title: Watchers
order: 8
legacy: /dev/vue/7_监听属性
sourceHash: c7728b5028190d88fda547a35fa7507dae1adf489bf1e6b908954f6d272fb85a
---

and`Vue2`It's the same as listening.`Vue3`You can also listen to data.

Attention, bugging data.**It must be.`响应式变量`**That's right.`ref`Or...`reactive`

## Listen to normal variables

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

## Listener Object

**If you use`reactive`To define the object, you can listen directly to the variable in the normal variable method.**

and`Vue2`Like, the default watch doesn't listen.**By`ref`Define Object**internal parameter values, so if only keep changes, and**It won't trigger.**watch

Add parameters if you need to listen deeply to an object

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

The same, and`Vue2`Like, if just modify by`ref`A certain parameter for a defined object, then`oldValue`and`newValue`It's the same value.

## Stop listening.

```js
const stopWatch=watch(sum, (newVal, oldVal)=>{
  if(newVal>10){
    stopWatch();
  }
})
```
