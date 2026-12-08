---
title: "Transition"
titleEn: "Transition"
order: 16
legacy: "/dev/vue/15_transition"
---

## 使用

`Transition`可以作为一个Vue的标签使用，里面需要有至少一个`v-if`或者`v-show`来控制切换的内容，比如这样

```html
<Transition name="fade">
  <div v-if="show" class="box">
    Hello Vue!
  </div>
</Transition>
```

注意给`Transition`标签添加name

在css中控制，控制的类名为:
- `<name>-enter-from` 动画起始状态
- `<name>-enter-active`	进入动画的整个过程
- `<name>-enter-to`	进入动画的结束状态
- `<name>-leave-from`	离开动画的起始状态
- `<name>-leave-active`	离开动画的整个过程
- `<name>-leave-to`	离开动画的结束状态

例如上面示例的渐变动画应该这样编写css

```css
/* name为fade */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  transition: opacity 0.5s ease;
}

.fade-enter-active,
.fade-leave-active {
  opacity: 1;
}
```
