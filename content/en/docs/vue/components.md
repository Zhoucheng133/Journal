---
title: Components
order: 4
legacy: /dev/vue/3_组件
sourceHash: 4293f5a209bff90f51805409c2e44219c8ca519bd4f321129c219083a4c5881a
---

You can use it.`Vue2`We'll see about that.`【Vue2】组件`

## Use component

The parent component says:
```vue
<template>
  <childPart />
</template>

<script setup>
import childPart from './components/childPartView.vue';
// 其它内容
</script>
```

## The parent component transmits functions/variables to the subcomponent

Attention, the parent component parameters obtained by the sub-component are:**I can't.**Modified in subcomponents

The parent component says:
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

That's what sub-components say.
```vue
<template>
  <div>{{ props.val }}</div>
</template>

<script setup>
const props = defineProps(["val", "handleClick"])
</script>
```

If you need to define the type of input parameter (TypeScript), you can do this.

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

Or...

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

## Parent component calls sub-component functions/variables

Note that the sub-component variables obtained by parent components can be modified in parent components

The parent component says:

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

The sub-component reads:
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

## Sub-component Call parent function

The parent component says:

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

That's what sub-components say.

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


## Global variable cross-layer transfer

In Define Component
```vue
<script setup>
import { provide } from 'vue'

provide(/* 注入名 */ 'message', /* 值 */ 'hello!')
</script>
```

Fetching components
```vue
<script setup>
import { inject } from 'vue'

const message = inject('message')
</script>
```
