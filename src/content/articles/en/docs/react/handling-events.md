---
title: Handling events
order: 6
legacy: /dev/react/6_事件绑定
sourceHash: 65e25274c9d00e892ca5b22832210cde6a05c072570d094a3fb6830c6ae2eb40
---

General`on`+ Event name, for example`onClick`It's a click event.

## Use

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

## Events with parameters

**Note, do not directly call the function of carrying parameters**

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

If you need to get an event at the same time`e`It can be written like:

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
