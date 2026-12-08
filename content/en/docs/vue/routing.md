---
title: "Routing"
titleEn: "Routing"
order: 14
legacy: "/dev/vue/13_Routing"
hash: 4a10b64f2c18e87356b865b1e961c8636551845c779a020531b07ced0327ee94
---

## Installing Router

Use the following command to install:

```bash
yarn add vue-router
```

## Creating Routes

Create a folder `router/index.ts` (`index.js`) under `src`.

```ts
// src/router/index.ts
import {createRouter, createWebHistory} from "vue-router";

import Home from "../pages/Home.vue";
import IncludeChildRoutes from "../pages/IncludeChildRoutes.vue";
import ChildRoute from "../pages/ChildRoute.vue";

const router=createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "主页",
      path: "/home",
      component: Home
      // 或者也可以这样
      // component: ()=>import("../pages/Home.vue")
    },
    {
      name: "含有子路由的路由"
      path: "/includeChildRoutes",
      component: IncludeChildRoutes,
      children: [
        {
          // 注意，子路由不要需添加斜线
          path: "childRoute",
          components: ChildRoute
        }
      ]
    },
    {
      path: '/',
      // 重定向
      redirect: '/home'
    }
    // ... 其它路由
  ]
})

export default router;
```


Import the router in `main.ts` (`main.js`).
```ts
// src/main.ts
// 注意，如果你的路由文件名不是index，需要指定文件
import router from "./router";

createApp(app).use(router).mount("#app")
```

## Using Routing

### Displaying Route Content

Use `RouterView` in Vue files to display route content.

```vue
<template>
   其它内容 -->
  <RouterView/>
</template>

<script lang=ts setup>
import { RouterView } from 'vue-router'
</script>
```

### Add a Button for Route Switching

```vue
<template>
   其它内容 -->
   active-class中使用当/home时的类样式表 -->
  <RouterLink to="/home" active-class="">切换到/home页面</RouterLink>
   或者也可以这么写 -->
  <RouterLink :to="{path: '/home', query:{/** Query参数 */}}" active-class="">切换到/home页面</RouterLink>
   或者根据路由名称跳转 -->
  <RouterLink :to="{name: '主页', query:{/** Query参数 */}}" active-class="">切换到/home页面</RouterLink>
</template>

<script lang=ts setup>
import { RouterLink } from 'vue-router'
</script>
```

## Passing Parameters

There are two types of parameters for routes: `query` and `param`.

### Passing Query Parameters

Query parameters are passed in the format `<URL>?key1=value1&key2=value2`, with different parameters separated by `&`.

You can pass parameters directly via the `to` property of `RouterLink`:

```vue
<RouterLink to="/home?key1=value1&key2=value2" active-class="">
  切换到/home页面
</RouterLink>
 或者 -->
<RouterLink :to="{path: '/home', query:{key1: 'value1', key2: 'value2'}}" active-class="">
  切换到/home页面
</RouterLink>
```


When receiving them:
```js
import { useRoute } from 'vue-router';
import { ref } from 'vue';
const route=useRoute();
// query<Object> 的内容为:
// 注意需要用ref包裹使其成为响应式
const query=ref(route.query)
```

### Passing Parameters with `param`

Parameters can be passed via the route address as `<URL>/value1/value2`.

You need to add placeholders in the `router`:

```js
const router=createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "主页"
      // 在路径上添加占位符
      path: "/home/:key1/:key2",
      // 对于可选参数，可以添加问号
      // path: "/home/:key1/:key2?"
      component: Home
    },
    // ... 其它路由
  ]
})
```


Alternatively, you can pass parameters directly using the `to` property in `RouterLink`:

```vue
<RouterLink to="/home/value1/value2" active-class="">
  切换到/home页面
</RouterLink>
 或者 -->
<RouterLink :to="{
  // 注意只能用name不能使用path
  name: '/home',
  params: {
    key1: 'value1',
    key2: 'value2'
  }
}" active-class="">
  切换到/home页面
</RouterLink>
```


When receiving them:

```js
import { useRoute } from 'vue-router';
import { ref } from 'vue';
const route=useRoute();
// query<Object> 的内容为:
// 注意需要用ref包裹使其成为响应式
const query=ref(route.params)
```

## Route Props Configuration

Modify the route configuration

```js
const router=createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "主页"
      path: "/home/:key1/:key2",
      component: Home,
      // 设定props为true，仅限于params参数
      props: true,
      // 或者可以这样写决定使用什么样的参数
      props(route){
        return {
          return route.query
        }
      }
    },
    // ... 其它路由
  ]
})
```


In the component
```js
defineProps(['key1', 'key2'])
```

## The replace Attribute of Routing

Simply add `replace` to the `RouterLink` tag.

## Programmatic Navigation

Routing can be implemented without relying on `RouterLink`.

```js
// 注意这里导入的是useRouter而不是useRoute
import {useRouter} from "vue-router"
const router=useRouter();
const linkto=()=>{
  router.push("/home");
  // 可以传递参数
  router.push({
    path: '/home', 
    query: {key1: 'value1', key2: 'value2'}
  })
}
```

## Route Guards

Commonly used for authentication before a route transition occurs.

```js
import {createRouter, createWebHistory} from "vue-router";

const router=createRouter({
  // 路由配置...
})

router.beforeEach(async (to) => {
  if (to.path === "/login" || to.path === "/register") {
    // 返回true表示直接放行
    return true;
  }
  // 假设需要验证身份
  const auth = await checkAuth();
  if(auth){
    return true;
  }
  // 如果验证没有通过，则跳转到登录
  return "/login";
});

export default router;

```