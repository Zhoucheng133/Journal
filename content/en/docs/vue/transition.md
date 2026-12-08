---
title: "Transition"
titleEn: "Transition"
order: 16
legacy: "/dev/vue/15_transition"
hash: b55576e71f529b06c01cee239b09a07f7989cea054b2d39b40c7e4927cff4628
---

## Usage

The `Transition` component can be used as a Vue tag. It must contain at least one `v-if` or `v-show` directive to control the content being toggled, like this:

```html
<Transition name="fade">
  <div v-if="show" class="box">
    Hello Vue!
  </div>
</Transition>
```


Note that you need to assign a `name` attribute to the `Transition` tag.

CSS classes for controlling animations are named as follows:
- `<name>-enter-from`: The starting state of the enter animation
- `<name>-enter-active`: The entire duration of the enter animation
- `<name>-enter-to`: The ending state of the enter animation
- `<name>-leave-from`: The starting state of the leave animation
- `<name>-leave-active`: The entire duration of the leave animation
- `<name>-leave-to`: The ending state of the leave animation

For example, the gradient animation in the previous sample should be implemented with CSS like this:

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