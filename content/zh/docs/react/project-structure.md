---
title: "文件结构"
titleEn: "Project structure"
order: 2
legacy: "/dev/react/2_文件结构"
---

在新创建的React项目中，在`src`目录下，只有这两个文件是必要的：

```js
// index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```

```js
// App.js
function App() {
  return (
    <div></div>
  );
}

export default App;

```
