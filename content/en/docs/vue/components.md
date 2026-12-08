---
title: "Components"
titleEn: "Components"
order: 4
legacy: "/dev/vue/3_Components"
hash: 4293f5a209bff90f51805409c2e44219c8ca519bd4f321129c219083a4c5881a
---

You can use the attribute syntax of `Vue2`. For details, see `【Vue2 Components】`.

## Using the Component

The parent component is written as follows:
```vue
<template>
  <childPart />
</template>

<script setup>
import childPart from './components/childPartView.vue';
// 其它内容
</script>
```

## Passing Functions/Variables from Parent to Child Components

Note that parameters passed from the parent component to the child component **cannot** be modified within the child component.

The parent component should be written as follows:
```vue
<template>
  <childPart :val="val" :handleClick="handleClick" />
</template>

<script setup>
import {ref} from "vue";
import childPart from './components/childPartView.vue';

var val=ref("Hello world!");
const handleClick=()=>{
  console.log("Hello world!");
}
</script>
```


The child component should be written as follows:
```vue
<template>
  <div>{{ props.val }}</div>
</template>

<script setup>
const props = defineProps(["val", "handleClick"])
</script>
```


If you need to define the type of this passed parameter (in TypeScript), you can do so like this:

```vue
<template>
  <div>{{ props.val }}</div>
</template>

<script setup lang="ts">
const props = defineProps<{
  val: string
}>()
</script>
```


Or:

```vue
<template>
  <div>{{ props.val }}</div>
</template>

<script setup lang="ts">
const props = defineProps({
  val: {
    type: String
    // 如果是自定义类型
    // type: Object as PropType<CustomType>,
    required: true
  }
})
</script>
```

## Parent Component Calling Child Component Functions/Variables

Note that the child component variables obtained by the parent component can be modified within the parent component.

The parent component should be written as follows:

```vue
<template>
  <childPart ref="childRef" />
  <button @click="callChild"></button>
</template>

<script setup>
import {ref} from "vue";

// 注意变量名和子组件的ref名称相同
const childRef=ref(null);

function callChild(){
  childRef.value.testFun("hello world!");
  consle.log(childRef.value.childVal)
}

</script>
```


The child component should be written as follows:
```vue
<template>
  
</template>

<script setup>

//可以暴露函数或者变量
function testFun(val){
  console.log(val);
}

const childVal="Hello world!";

// 注意要设置为暴露
defineExpose({
  testFun,
  childVal
})

</script>
```

## Child Component Calling Parent Component Functions

The parent component should be written as follows:

```vue
<template>
  <childPart @testFun="testFun" />
</template>

<script setup>

function testFun(val){
  // ...
}

</script>
```


The child component should be written as follows:

```vue
<template>
  <button @click="testFun">测试按钮</button>
</template>

<script setup>
// 注意定义需要emit的函数
const emit = defineEmits([ "testFun" ]);

function testFun(){
  emit("testFun", "hello"); // emit(函数, 参数)
}

</script>
```

## Global Variable Cross-Layer Passing

In the component definition:
```vue
<script setup>
import { provide } from 'vue'

provide(/* 注入名 */ 'message', /* 值 */ 'hello!')
</script>
```


In the component retrieval:
```vue
<script setup>
import { inject } from 'vue'

const message = inject('message')
</script>
```