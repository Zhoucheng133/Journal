---
title: "Variables and functions"
titleEn: "Variables and functions"
order: 3
legacy: "/dev/react/3_变量和函数"
hash: 3108d0cf926da5de0d193972b25c9ae6cfdf81a95d1b19d46cae208f6190be63
---

React uses JSX syntax—note that it is represented with `{  }`, rather than Vue's `{{  }}`.

## Undefined Variables

```js
// App.js
function App() {
  return (
    <div>{ "Hello world!" }</div>
  );
}

export default App;
```

## JavaScript Variables

```js
// App.js

const word="Hello world!";

function App() {
  return (
    <div>{ word }</div>
  );
}

export default App;
```

## Function Calls

```js
// App.js

function word(){
  return "Hello world!";
}

function App() {
  return (
    // 注意调用函数添加括号
    <div>{ word() }</div>
  );
}

export default App;
```

## Method Invocation

```js
// App.js

function App() {
  return (
    // 获取今天的日期
    <div>{ new Date().getDate() }</div>
  );
}

export default App;
```

## Style Invocation

```js
// App.js

function App() {
  return (
    // 注意，样式是一个对象，因为需要套两层大括号，类似于Vue的v-bind
    <div style={{ color: 'red'}}>Hello world!</div>
  );
}

export default App;
```


Generally, you can write React styles like this:

```js

function App() {
  return (
    <div>
      <div style={style.divStyle}>红色字体部分</div>
    </div>
  );
}

const style = {
  // 注意css属性使用小驼峰命名
  divStyle: {
    color: 'red',
  }
}

export default App;

```