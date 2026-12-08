---
title: "钩子函数"
titleEn: "Lifecycle hooks"
order: 11
legacy: "/dev/vue/10_钩子函数"
---

## onMounted

在所有组件加载完成之后执行的代码

```vue
<script setup>
onMounted(() => {
  // 在组件挂载后执行的代码
});
</script>
```

## onUpdated

在组件更新的之后执行的代码

```vue
<script>
onUpdated(() => {
  // 在组件更新后执行的代码
});
</script>
```
