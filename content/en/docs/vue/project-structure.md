---
title: "File Structure"
titleEn: "Project structure"
order: 3
hash: 031b92a0c03749b131957f745ff4144e7b068bab1f839b83339bf6cf4bcf950c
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