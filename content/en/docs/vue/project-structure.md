---
title: "Project Structure"
titleEn: "Project structure"
order: 3
legacy: "/dev/vue/2_ProjectStructure"
hash: 916f04f43ac4c72e0229ed578281b6f4c8fba7dfbd6117b9a19c15897b082438
---

Typical `Vue3` files are structured as follows:

## HTML Content

```html
<template>

</template>
```


Note that, unlike in Vue 2, the `template` can contain multiple tags and does not require a unique `div` tag.

## Script Content
```html
<script setup lang='ts'>

</script>
```


Note: If you need to use Vue 2 syntax, see `【Vue 2】File Structure`. You can use it directly, and both versions can coexist (though this is not recommended).

## Style Content

```html
<style scoped>

</style>
```

Similar to Vue 2, adding `scoped` can prevent styles from leaking.