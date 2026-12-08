---
title: "useEffect"
titleEn: "useEffect"
order: 11
legacy: "/dev/react/11_useeffect"
hash: 41049339b3475a11a45b7721b5f518abb185aea52e70ee0c9b2ac6b2923ebcac
---

useEffect( callback function, dependencies )

## Operations Executed After the Component is Mounted

Similar to Vue's `mounted`, these are operations executed when the component is mounted.

At this point, the dependency array is an empty array: `useEffect(() => { function body }, [])`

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

## As an Update Hook Function

Similar to Vue's `updated`, this runs when the component updates.

At this point, dependencies are empty (no dependencies required): `useEffect(()=>{ function body })`

**Note: This also executes during component mounting.**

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

## Hook Functions for Listening to Dependencies

Similar to Vue's `watch`, this executes when specific variables change.

In this case, the dependency is the variable that needs to be watched: `useEffect(() => { function body }, [variable1, variable2, ...])`

**Note:** This will also execute when the component mounts.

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


If you don't want the callback function to execute on mount, you can add a variable check to determine if mounting is complete:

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

## Clearing Side Effects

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