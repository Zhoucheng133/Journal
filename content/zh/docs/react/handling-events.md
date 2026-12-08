---
title: "事件绑定"
titleEn: "Handling events"
order: 6
legacy: "/dev/react/6_事件绑定"
---

一般使用`on`+事件名称，比如`onClick`就是点击事件

## 使用

```js

function App() {
  const handleClick=()=>alert("This is a message");

  return (
    <div>
      <button onClick={ handleClick }>按钮</button>
    </div>
  );
}

export default App;

```

## 含有参数的事件

**注意，不要直接调用携带参数的函数**

```js
function App() {
  const handleClick=(value)=>alert("This is a message: "+value);

  // 使用箭头函数调用
  return (
    <div>
      <button onClick={ ()=>handleClick("hello!") }>按钮</button>
    </div>
  );
}

export default App;
```

如果同时需要获取事件`e`，可以这么写：

```js
function App() {
  const handleClick=(value, e)=>alert("This is a message: "+value);

  // 使用箭头函数调用
  return (
    <div>
      <button onClick={ (e)=>handleClick("hello!", e) }>按钮</button>
    </div>
  );
}

export default App;
```
