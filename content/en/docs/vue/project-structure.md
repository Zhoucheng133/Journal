---
title: Project structure
order: 3
legacy: /dev/vue/2_文件结构
sourceHash: 916f04f43ac4c72e0229ed578281b6f4c8fba7dfbd6117b9a19c15897b082438
---

`Vue3`The documents are generally as follows:

## HTML Content

```html
<template>

</template>
```

Attention, and...`Vue2`It's different.`template`There are multiple labels down there, not the only one.`div`Label

## Script content
```html
<script setup lang='ts'>

</script>
```

Attention, if you need to use`Vue2`Syntax: See`【Vue2】文件结构`, can be used directly and both may exist simultaneously (not recommended)

## syle content

```html
<style scoped>

</style>
```
and`Vue2`Same, add`scoped`It'll prevent the styles from penetrating.
