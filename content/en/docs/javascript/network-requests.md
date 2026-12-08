---
title: "Network requests"
titleEn: "Network requests"
order: 4
legacy: "/dev/javascript/4_Network requests"
hash: 9c32f9b65665c9ee7736b8ca13e1eb9ef5acc13ccca8cef3737ff59fe1c77657
---

## Install `axios`

### Installing `axios` in Webpack

Use the command:

```bash
yarn add axios
```


Or:

```bash
npm install axios
```

### Installing from a Separate HTML File

Add this line:

Note that the version below may be outdated. For details, [click here](https://www.axios-http.cn/docs/intro).

```html
<script src="https://cdn.jsdelivr.net/npm/axios@1.1.2/dist/axios.min.js"></script>
```


Or:

```html
<script src="https://unpkg.com/axios@1.1.2/dist/axios.min.js"></script>
```

## Using `axios`

In `Webpack`, you first need to add this line:

```js
const axios = require("axios");
```


For standalone HTML pages, you can use it directly.

### GET Requests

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

### POST Request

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