---
title: Network requests
order: 4
legacy: /dev/javascript/4_网络请求
sourceHash: 9c32f9b65665c9ee7736b8ca13e1eb9ef5acc13ccca8cef3737ff59fe1c77657
---

## Install`axios`

### Install in Webpack`axios`

Use command:

```bash
yarn add axios
```

Or:

```bash
npm install axios
```

### Install in a separate HTML file

Add this line

Attention, the next version may be an out-of-date version.[Click here.](https://www.axios-http.cn/docs/intro)View

```html
<script src="https://cdn.jsdelivr.net/npm/axios@1.1.2/dist/axios.min.js"></script>
```

Or...

```html
<script src="https://unpkg.com/axios@1.1.2/dist/axios.min.js"></script>
```

## Use`axios`

Yes.`Webpack`in which the following line should be added:

```js
const axios = require("axios");
```

Just use the standalone HTML page

### Get Request

```js
axios.get('/link/to/get', {
  // 参数
  params: {
    ID: 12345
  },
  // 头信息
  headers: {
    token: 12345
  }
})
.then((response) => {
  // 处理成功情况
  console.log(response);
})
.catch((error) => {
  // 处理错误情况
  console.log(error);
})
.finally(() => {
  // 总是会执行
});
```

### Post Request

```js
// formData为post内容
axios.post('/link/to/post', formData, {
  // 参数
  params: {
    ID: 12345
  },
  // 头信息
  headers: {
    token: 12345
  },
})
.then((response) => {
  // 处理成功情况
  console.log(response);
})
.catch((error) => {
  // 处理错误情况
  console.log(error);
})
.finally(() => {
  // 总是会执行
});
```
