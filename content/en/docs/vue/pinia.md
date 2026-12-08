---
title: "Pinia"
titleEn: "Pinia"
order: 13
legacy: "/dev/vue/12_pinia"
hash: 21f688effa48d99c618a5ec89e955fc41246003b85359b82126f50e9a49e64ef
---

## Difference from Hooks

Pinia is a state manager with effects similar to Vue 3's `Hooks`. However, unlike `Hooks`, if different Vue files call the same `Hook` file, they will have separate variables. For example:

```vue
<template>
  <div>
    {{ num }}
    <button @click="add">测试按钮</button>
  </div>
</template>

<script setup lang="ts">
import useAdd from './hooks/useAdd';

let {num, add}=useAdd();

</script>

<style>
</style>
```


```ts
// useAdd.js
import { ref } from "vue";

export default function(){
  let num=ref(0);

  const add=()=>{
    num.value+=1;
  }

  return {num, add};
}
```


When another Vue file also calls the `useAdd` file:

```vue
<template>
  <div>
    {{ num }}
  </div>
</template>

<script setup lang="ts">
import useAdd from './hooks/useAdd';

let {num, add}=useAdd();

</script>
```


The variable `num` inside it will not increment when `add` is called in `App.vue`. In other words, even though the same file is being called and the variable names are identical, the actual variables remain independent for each instance. Pinia was created to solve this problem.

## Installing Pinia

Install using a package manager

```bash
yarn add pinia

# Or use npm
npm install pinia
```

导入到`main.js`或者`main.ts`

```ts
import { createApp } from 'vue';
import { createPinia } from 'pinia'
import App from './App.vue';

const pinia = createPinia()

createApp(App).use(pinia).mount('#app')
```

## Using Pinia

You need to create a new `store` file to hold the state (syntactic sugar):

```ts
import { defineStore } from "pinia";
import { ref } from "vue";
export default defineStore("main", ()=>{
  let count=ref(0);
  function add(){
    count.value+=1;
  }
  return { count, add };
})
```


<details>
<summary>Full implementation</summary>

```ts
import { defineStore } from "pinia";
export default defineStore("main", {
  actions: {
    // 动作函数
    add(){
      this.count+=1;
    }
  },
  state(){
    // 状态
    return {
      count: 0,
    }
  },
  getters: {
    // 计算属性
    bigSun():number{
      return this.sum*10
    }
  }
})
```


</details>

When using it in a page:

```vue
<template>
  <div>
    {{ mainStore.count }}
    <button @click="add">Add</button>
  </div>
</template>

<script setup lang="ts">
import main from "./stores/main";
const mainStore=main();
const add=()=>{
  mainStore.count+=1;
  // 或者
  mainStore.$patch({
    count: mainStore.count+1
  })
  // 或者
  mainStore.add();
}
</script>
```


You can also use it like this:

```vue
<template>
  <div>
    {{ count }}
    <button @click="add">Add</button>
  </div>
</template>

<script setup lang="ts">
import main from "./stores/main";
import { storeToRefs } from "pinia";

const mainStore=main();
const { count } = storeToRefs(mainStore);
const add=()=>{
  count+=1;
}
count.$subscribe((mutate, state)=>{
  // 监听变化
})
</script>
```

## Note

```ts
// store.main.ts
import { defineStore } from "pinia";
import { ref } from "vue";
export default defineStore("main", ()=>{
  let count=ref(0);
  // 如果是响应式的，不要直接赋值
  // 错误写法:
  // let count=0
})
```


```ts
// App.vue
import main from "./stores/main";

// 可以正确执行
const adder_1=()=>{
  main().count+=1;
}

// 错误操作
let { count }=main();
const adder_2=()=>{
  count+=1;
}

// 也可以这么写
let { count }=storeToRefs(main());
const adder_2=()=>{
  count+=1
}
```