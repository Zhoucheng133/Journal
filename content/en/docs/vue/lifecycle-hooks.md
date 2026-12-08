---
title: "Lifecycle hooks"
titleEn: "Lifecycle hooks"
order: 11
legacy: "/dev/vue/10_钩子函数"
hash: fb9f8e72fe53f61ad6af5b177a2a58209b4ec5d1637478d9e72645a838e7b9b2
---

## onMounted

Code executed after all components have finished loading

```vue
<script setup>
onMounted(() => {
  // 在组件挂载后执行的代码
});
</script>
```

## onUpdated

Code executed after a component is updated

```vue
<script>
onUpdated(() => {
  // 在组件更新后执行的代码
});
</script>
```