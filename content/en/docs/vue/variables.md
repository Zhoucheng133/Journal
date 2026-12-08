---
title: "Variables"
titleEn: "Variables"
order: 5
legacy: "/dev/vue/4_Variables"
hash: 88f077960f37a44809cbf1d8698957a44779c10ea3531b0a508ec7a388153fe8
---

Unlike `Vue2`, in `Vue3`, variables are divided into `fixed variables` and `reactive variables`.

## Variable Types

### Fixed Variables

Fixed variables are variables with fixed values. These variables are generally used relatively infrequently, because once a value is assigned to them, the content they display on the page **will not change**.

```vue
<template>
  <div>{{ text }}</div>
</template>

<script setup lang='ts'>

let text="Hello Vue3!";

</script>
```


**Note: No matter how you assign a value to the variable `text`, the displayed `text` will not change in any way.**

### Reactive Variables

```vue
<template>
  <div>{{ text }}</div>
</template>

<script setup lang='ts'>

// 注意要引入
import {ref} from "vue";
let text=ref("Hello Vue3!");

// 或者如果是数组和对象，可以这样
import {reactive} from "vue";
let text=reactive(["apple", "banana"])

</script>
```


**Note:** `ref` can be used to create all types of reactive variables, whereas `reactive` is limited to creating reactive variables for objects and arrays.

## Using Variables

### Using Variables in HTML Tags

All variables can be used directly within `HTML tags`.

```vue
<template>
  <div>{{ text1 }}</div>
  <div>{{ text2 }}</div>
</template>

<script setup lang='ts'>

import {ref} from "vue";
let text1="Hello Vue3!";
let text2=ref("Hello Vue3!");

</script>
```


Both lines of code above display "Hello Vue3!", with no difference between them.

### Using in the script Tag

In the `script tag`, all **fixed variables** can be used directly, but **reactive variables** need to have their values changed accordingly.

Below is an **incorrect** example: **fixed variables cannot have their values modified**.
```vue
<template>
  <div>{{ num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

// 注意，这是错误示例！！
let num=0;
function changeNum(){
  num+=1;
}

</script>
```


For **reactive variables** created using `ref`, you must use `.value` to change their value.

```vue
<template>
  <div>{{ num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

import {ref} from "vue";
let num=ref(0);
function changeNum(){
  num.value+=1;
}

</script>
```


For **reactive variables** created using `reactive`, you can directly modify the values within an **array or object**.

```vue
<template>
  <div>{{ obj.num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

import {reactive} from "vue";
let obj=reactive({
  num: 1,
  name: 'zhangsan'
});
function changeNum(){
  obj.num+=1;
}

</script>
```


**Note!** You cannot assign a new value directly to the entire **reactive variable** created with `reactive`.

**Here is an incorrect example:**

```vue
<template>
  <div>{{ obj.num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

import {reactive} from "vue";
// 注意，这是错误示例！！
let obj=reactive({
  num: 1,
  name: 'zhangsan'
});
function changeNum(){
  obj={
    num: 2,
    name: 'lisi'
  }
}
</script>
```


If you need to overwrite the original object, you can write it like this:

```vue
<template>
  <div>{{ obj.num }}</div>
  <button @click="changeNum">按钮</button>
</template>

<script setup lang='ts'>

import {reactive} from "vue";

// 注意，这是错误示例！！
let obj=reactive({
  num: 1,
  name: 'zhangsan'
});
let obj2={num: 2, name: 'lisi'};
function changeNum(){
  Object.assign(obj, obj2);
}
</script>
```

## Two-Way Binding
```vue
<template>
  <div>
    <input v-model:value="text" />
  </div>
</template>
<script setup lang="ts">

import {ref} from "vue";

var text=ref("");

</script>
```