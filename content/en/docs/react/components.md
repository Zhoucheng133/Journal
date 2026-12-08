---
title: "Component"
titleEn: "Components"
order: 7
legacy: "/dev/react/7_组件"
hash: 07e21fcc49616df06a3dd8e6f0742a692e6424e25cf26e36a7de4ab6030176a4
---

Note: Component names use camel case.

## Basic Usage

```js

function Button(){
  return <button>点击这里</button>
}

// 成对和自闭合都可以
function App() {
  return (
    <div>
      <Button/>
    </div>
  );
}

export default App;
```

## Passing Data from Parent to Child Components

```js
// 传递传递参数的形式是一个Object对象
function Button(props){

  return <button onClick={() => console.log(props.val)}>点击这里</button>
}

function App() {
  return (
    <div>
      {/* 注意传递字符串变量的时候大括号{}可以省略，但是其它类型的变量必须添加 */}
      <Button val={ "hello world!" } />
    </div>
  );
}

export default App;
```


If there are multiple parameters, you can do it like this:
```js
// 传递传递参数的形式是一个Object对象
function Button({ prop1, prop2 }){

  return <button onClick={() => console.log(props1 + props2)}>点击这里</button>
}

function App() {
  return (
    <div>
      <Button prop1={ "hello world!" } prop2={ false } />
    </div>
  );
}

export default App;
```



Note that if child tags are used, the `children` prop will be automatically passed (not commonly used).

```js
function Button(props){
  /* 
    props的值为:
    {
      children: <span/>
    }
    注意，children的值为节点
  */
  return <button onClick={() => console.log(props)}>点击这里</button>
}

function App() {
  return (
    <div>
      <Button>
        <span>Hello world!</span>
      </Button>
    </div>
  );
}

export default App;
```

## Passing Data from Child Components to Parent Components

```js
function Button({ onGetMsg }){
  const msg="Hello world!";
  return (
    <button onClick={() => onGetMsg(msg)}>按钮</button>
  )
}

function App() {

  const getMsg=(msg)=>{
    console.log(msg);
  }

  return (
    <div>
      <Button onGetMsg={ getMsg } />
    </div>
  );
}

export default App;
```

## Global Variable Passing Across Layers

```js
import { createContext, useContext } from "react";

const LocalVal=createContext();

function A(){
  const val=useContext(LocalVal);
  
  return (
    <div>
      This is A, {val}
    </div>
  )
}

function App() {

  return (
    <div>
      <LocalVal.Provider value={"Hello world!"}>
        <A/>
      </LocalVal.Provider>
    </div>
  );
}

export default App;
```


Note: You can also pass the `useState` array to modify a variable in any component:


```js
import { createContext, useContext, useState } from "react";

const LocalVal=createContext();

function A(){
  const val=useContext(LocalVal);

  const change=()=>{
    val.setVal("Hello React!");
  }
  
  return (
    <div>
      This is A, {val.val}
      <button onClick={change}>Inner Change!</button>
    </div>
  )
}

function App() {

  const [val, setVal] = useState("Hello world!");

  const change=()=>{
    setVal("Hello world!");
  }

  return (
    <div>
      <LocalVal.Provider value={{val, setVal}}>
        <A/>
        <button onClick={change}>Outer Change!</button>
      </LocalVal.Provider>
    </div>
  );
}

export default App;
```


Note that if two components are not in the same file, you need to manually export `createContext()`.

```js
// App.js
import { createContext } from "react";
import ComponentA from "components/ComponentA"

export const LocalVal=createContext();

function App() {

  return (
    <div>
      <LocalVal.Provider value={"Hello world!"}>
        <A/>
      </LocalVal.Provider>
    </div>
  );
}

export default App;
```


```js
// components/ComponentA.js
import { useContext } from "react";
import { LocalVal } from "../App";
function A(){
  const val=useContext(LocalVal);
  
  return (
    <div>
      This is A, {val}
    </div>
  )
}
```


Note that `value={{val, setVal}}` is equivalent to
```js
value={
  {
    "val": val,
    "setVal": setVal,
  }
}
```