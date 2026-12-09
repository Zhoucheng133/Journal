---
title: "Event Binding"
titleEn: "Handling events"
order: 6
hash: 019fa6d88c632524aff3aca11e5d11f59653fdcfebec983daf9aa3af49a093e4
---

Generally, use `on` followed by the event name; for example, `onClick` refers to a click event.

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