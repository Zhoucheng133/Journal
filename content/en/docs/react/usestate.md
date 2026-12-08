---
title: useState
order: 8
legacy: /dev/react/8_usestate
sourceHash: e6756a400ffe5f908a2e848b35257bec86d98dbf9c28ca1d4fbdd3fae590800e
---

`useState`It's a state variable, and it's in Vue3.`ref`Similarly, the variable created by React default is an off-state variable (i.e. it will not be updated on the page after the variable has been updated)

## Defines a state variable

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

## Defines the status variable for an object/array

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

## Two-way binding of forms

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
