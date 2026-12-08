---
title: "Event Binding"
titleEn: "Handling events"
order: 6
legacy: "/dev/react/6_Event Binding"
hash: 65e25274c9d00e892ca5b22832210cde6a05c072570d094a3fb6830c6ae2eb40
---

Typically, use `on` followed by the event name; for example, `onClick` refers to a click event.

## Usage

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

## Events with Parameters

**Note: Do not directly call functions that carry parameters.**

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


If you also need to access the event `e`, you can write it like this:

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