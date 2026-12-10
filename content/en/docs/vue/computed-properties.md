---
title: "Computed Properties"
order: 7
hash: 5af4164363c37f0f5381ba449d621ca4e7e68032de2e427c598ec0e959397a31
---

Note that, similar to Vue2, using computed properties and functions often achieves the same result. However, if you need to display data on the page, use computed properties instead of functions.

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


**Note:** If you want to use a function in place of a computed property, you must add `()` when calling it in your HTML.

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