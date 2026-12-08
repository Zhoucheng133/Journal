---
title: Computed properties
order: 7
legacy: /dev/vue/6_计算属性
sourceHash: 89147e9b6ab91311e3f686de5d458c5bebad87b6f0e7e545df85bc9e0ffccabb
---

Attention, and...`Vue2`Similarly, many times the computational properties and functions are used with the same effect to some extent, but if you need to show them on the page, use the calculation attributes rather than the function

```vue
<template>
  姓<input type="text" v-model="firstName"><br>
  名<input type="text" v-model="lastName"><br>
  {{ fullName }}
</template>

<script setup lang="ts">
import {ref} from "vue";

var firstName=ref("");
var lastName=ref("");

let fullName=computed(()=>{
  return firstName.value+" "+lastName.value;
})

</script>

<style>
</style>
```

**Note: If you want to use a function instead of calculating properties, need to`HTML`Middle Call Add`()`**

```vue
<template>
  姓<input type="text" v-model="firstName"><br>
  名<input type="text" v-model="lastName"><br>
  {{ getFullName() }}
</template>

<script setup lang="ts">
import {ref} from "vue";

var firstName=ref("");
var lastName=ref("");

function getFullName(){
  return firstName.value+" "+lastName.value;
}

</script>

<style>
</style>
```
