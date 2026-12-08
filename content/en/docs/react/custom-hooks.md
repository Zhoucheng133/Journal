---
title: "Custom Hooks"
titleEn: "Custom hooks"
order: 12
legacy: "/dev/react/12_自定义hook"
hash: 5279811d2e65eb5c2afae3bb5de6102c733ef3b52f93cd98e7b16569cfc41554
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