---
title: "Custom Hooks"
titleEn: "Custom hooks"
order: 12
hash: f30facebaa34956909fa563b7d4aa8a5ca39415ba0badab0b840c6e7d1f0c745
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