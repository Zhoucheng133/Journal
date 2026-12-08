---
title: "Accessing DOM elements"
titleEn: "Accessing DOM elements"
order: 10
legacy: "/dev/react/10_获取dom元素"
hash: 3cf93141e46b4d3cb3220bda20df35e7418431be106a4dd6ac6d6d1ea9b42273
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