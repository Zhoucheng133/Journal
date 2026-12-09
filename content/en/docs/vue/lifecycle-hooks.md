---
title: "Lifecycle hooks"
titleEn: "Lifecycle hooks"
order: 11
hash: 5c4431190e3b8641e3356a898258e37277a41eb2ed8a0fb4be780b3e888f4cb8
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