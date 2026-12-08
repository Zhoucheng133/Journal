---
title: Transition
order: 16
legacy: /dev/vue/15_transition
sourceHash: b55576e71f529b06c01cee239b09a07f7989cea054b2d39b40c7e4927cff4628
---

## Use

`Transition`It can be used as a Vue label that needs at least one inside.`v-if`Or...`v-show`To control the content of the switch, for example.

```html
<Transition name="fade">
  <div v-if="show" class="box">
    Hello Vue!
  </div>
</Transition>
```

Here you go.`Transition`Tag Add Name

Controlled in css, controlled by the class name:
- `<name>-enter-from` Animation Start State
- `<name>-enter-active`	Into the whole process of animation.
- `<name>-enter-to`	Enter the end state of the animation
- `<name>-leave-from`	Leave the animation start state
- `<name>-leave-active`	Leave the whole process of animation
- `<name>-leave-to`	Leave the end state of the animation

For example, the example above should be used to prepare a gradual change drawingcs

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
