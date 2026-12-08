---
title: Pinia
order: 13
legacy: /dev/vue/12_pinia
sourceHash: 21f688effa48d99c618a5ec89e955fc41246003b85359b82126f50e9a49e64ef
---

## Different from Hook.

Pinia's a state manager. It works like Vue3.`Hook`, but with`Hook`The difference is if a different Vue file calls one`Hook`The document, then has different variables, such as:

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

When calling this file again in another vue file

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

Variables of which`num`♪ Won't follow ♪`App.vue`Medium Call`add`And the addition, it can be said that although the same file is called and the name of the variable is the same, the actual variables are independent, and Pinia is trying to solve this problem.

## Installation of Piia

Install with Package Manager

```bash
yarn add pinia
# 或者使用 npm
npm install pinia
```

Import to`main.js`Or...`main.ts`

```ts
import { createApp } from 'vue';
import { createPinia } from 'pinia'
import App from './App.vue';

const pinia = createPinia()

createApp(App).use(pinia).mount('#app')
```

## Use Piia

Need a new one`store`File for storage status (grammatic sugar):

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
<summary>Full Writing</summary>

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

When used on page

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

That's how it works.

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

## Attention.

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
