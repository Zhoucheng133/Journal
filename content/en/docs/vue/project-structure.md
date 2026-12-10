---
title: "File Structure"
order: 3
hash: bf17d63521e07915f7b3cad5e4fb45782d75bca8b49b6f403539f993dea5d4a1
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


Note: If you need to use Vue 2 syntax, see `【Vue2】File Structure`. You can use it directly, and both versions can coexist (though this is not recommended).

## Style Content

```html
<style scoped>

</style>
```

Similar to Vue 2, adding `scoped` can prevent styles from leaking.