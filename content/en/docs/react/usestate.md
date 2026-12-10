---
title: "useState"
order: 8
hash: eb450688fdd53b7644b98082908515e6bf31e93074048e8a83044c628b4c75ba
---

`useState` is a state variable, similar to `ref` in Vue 3. By default, variables created in React are non-state variables (meaning the page will not update when the variable changes).

## Define a State Variable

```js
// 注意引入useState
import { useState } from "react";

function App() {
  // 注意创建的是一个数组，前者是一个变量，后者是一个修改变量的函数
  const [cnt, setCnt]=useState(0);

  const add=()=>{
    // 使用setCnt不仅会修改cnt的值，也会更新视图
    setCnt(cnt+1);
  }

  return (
    <div>
      <button onClick={add}>Count={cnt}</button>
    </div>
  );
}

export default App;
```

## Define a State Variable for an Object/Array

```js
import { useState } from "react";

function App() {
  const [form, setForm]=useState({
    "name": "Andy"
  });

  const change=()=>{
    setForm({...form, "name": "Ryan"});
    // 或者也可以这么写
    setForm(Object.assign({}, form, {"name": "Ryan"}));
    // 又或者也可以这么写
    const newVal=Object.create(form);
    newVal.name="Ryan";
    setForm(newVal);

    // 下面的写法是错误的，务必创建一个全新的对象
    setForm(Object.assign(form, {"name": "Ryan"}));
  }

  return (
    <div>
      <button onClick={change}>{form.name}</button>
    </div>
  );
}

export default App;
```

## Form Two-Way Binding

```js
import { useState } from "react";

function App() {

  const [value, setValue]=useState("");
  return (
    <div>
      <input value={ value } onChange={ (e)=>setValue(e.target.value) } type="text" />
    </div>
  );
}

export default App;
```