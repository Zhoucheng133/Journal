---
title: "Hook Functions"
order: 11
hash: 51a915137aa5567de6adf34b11c0505a44fc98454570d57290c3d403e604c71e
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