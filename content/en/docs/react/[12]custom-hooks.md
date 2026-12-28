---
title: "Custom Hook"
order: 12
hash: 36ac3c60bae20f4ad99b488e7705b4a6c802f81e0f713b2bbd8d471d771dbc84
---

Similar to a composable function in Vue 3, this can be used to store reusable methods.

```js
import { useState } from "react";

// 注意命名，用use开头小驼峰命名，不然会报错
function useToggle(){
  const [show, setShow]=useState(true);
  const toggle=()=>{
    setShow(!show);
  };
  return {show, toggle}
}

function App() {

  const {show, toggle}=useToggle();

  return (
    <div>
      <button onClick={toggle}>测试按钮</button>
      {show && <div>Test content</div>}
    </div>
  );
}

export default App;
```