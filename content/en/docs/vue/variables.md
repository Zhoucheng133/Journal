---
title: Variables
order: 5
legacy: /dev/vue/4_变量
sourceHash: 88f077960f37a44809cbf1d8698957a44779c10ea3531b0a508ec7a388153fe8
---

and`Vue2`It's different.`Vue3`The variable is divided into`固定变量`and`响应式变量`

## Variable Type

### Fixed Variables

A fixed variable is a fixed variable, which generally uses relatively few variables because once the value has been given, what it displays on the page.**It won't change.**

```vue
<template>
  <div>{{ text }}</div>
</template>

<script setup lang='ts'>

let text="Hello Vue3!";

</script>
```

**Attention, whatever you give to variables.`text`Grant value, displayed on page`text`Nothing's gonna change.**

### Response variable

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

**Attention.`ref`Can be used to create all responsive variables, and`reactive`Only responsive variables for objects and arrays can be created**

## Use of Variables

### Use in HTML tab

All variables in`HTML标签`It can be used directly.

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

Both lines of the code are "Hello Vue3!" It makes no difference.

### Use in script tab

Yes.`script标签`All of it.`固定变量`It can be used directly, but...`响应式变量`It needs to be changed according to the circumstances.

Here we go.**Error**Example:**Fixed variable cannot modify its value**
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

For use`ref`Created`响应式变量`It needs to be passed.`.value`To change its value.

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

For use`reactive`Created`响应式变量`It can be repaired directly.**Array or Object**Value in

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

**Attention!Use`reactive`Created`响应式变量`Could not directly assign value to the entire variable**

**Here's an example of a mistake.**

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

If you need to cover the original object, you can write that.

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

## Bind in two directions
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
