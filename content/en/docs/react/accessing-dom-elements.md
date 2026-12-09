---
title: "Accessing DOM elements"
titleEn: "Accessing DOM elements"
order: 10
hash: 0bc6af961da1b7acceffe66b813110398bef36b076118e34db7ce601ee6459b6
---

```js
import { useRef } from "react";

function App() {

  function changeColor(){
    // 注意获取DOM元素添加.current
    textRef.current.style.color="red";
  }

  const textRef=useRef(null);

  return (
    <div>
      <div ref={textRef}>测试文本</div>

      <button onClick={ changeColor }>测试按钮</button>
    </div>
  );
}

export default App;
```