---
title: useEffect
order: 11
legacy: /dev/react/11_useeffect
sourceHash: 41049339b3475a11a45b7721b5f518abb185aea52e70ee0c9b2ac6b2923ebcac
---

UseEffect (Return function, dependent item)

## Operation carried out after mount as component

It's like Vue.`mounted`, an operation performed while the component is mounted

At this time relying on the entry to be an empty array: `useEffect(()=>{ 函数体 }, [])`

```js
import React, { useEffect } from 'react';

function App() {

  useEffect(() => {
    // 最常见的用法就是网络请求
    // 第一个参数是一个回调函数，用于执行挂载这个组件时候的操作
    axios.get('https://api.example.com/data')
    .then(response => {
      setData(response.data);
    })
    .catch(error => {
      console.error('Error fetching data:', error);
    });
    // 此时useEffect第二个参数为空数组
  }, []);

  return (
    <div>
      {/* 组件内容 */}
    </div>
  );
}

export default App;
```

## As an updated hook function

It's like Vue.`updated`, execute when components are updated

Reliance item is empty at this time (does not need to rely item): `useEffect(()=>{ 函数体 })`

**Attention, components will be executed when mounted.**

```js
import { useEffect, useState } from "react";

function App() {

  useEffect(()=>{
    console.log("onUpdate!");
  })

  const [cnt, setCnt]=useState(0)

  return (
    <div>
      <button onClick={()=>setCnt(cnt+1)}>测试按钮: {cnt}</button>
    </div>
  );
}

export default App;
```

## The hook function that relies on the item for listening.

It's like Vue.`watch`, executed at a time of change in a given variable

At this point, depend on the entry as a variable that needs to be monitored: `useEffect(()=>{ 函数体 }, [变量1, 变量2, ...])`

**Attention, components will be executed when mounted.**

```js
import { useEffect, useState } from "react";

function App() {

  const [cnt, setCnt]=useState(0)

  useEffect(()=>{
    console.log("onUpdate!");
  }, [cnt])
  

  return (
    <div>
      <button onClick={()=>setCnt(cnt+1)}>测试按钮: {cnt}</button>
    </div>
  );
}

export default App;
```

If you do not want to perform a callback function when mounted, add a variable to determine whether the mount is complete:

```js
import { useEffect, useState } from "react";

function App() {

  const [cnt, setCnt]=useState(0);
  const [init, setInit]=useState(false);

  useEffect(()=>{
    if(!init){
      setInit(true);
    }else{
      console.log("onUpdate!");
    }
  }, [cnt])
  

  return (
    <div>
      <button onClick={()=>setCnt(cnt+1)}>测试按钮: {cnt}</button>
    </div>
  );
}

export default App;
```

## Clear side effects

```js
import { useEffect } from "react";

function App() {


  useEffect(()=>{
    return ()=>{
      // 在清除这个组件的时候自动执行这个操作
      // 多用于清理计时器等功能
    }
  })
  

  return (
    <div>
      
    </div>
  );
}

export default App;
```
