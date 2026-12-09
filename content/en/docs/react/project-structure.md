---
title: "File Structure"
titleEn: "Project structure"
order: 2
hash: 752ebee315d7838587f2a52f07a3a4ba9f6f665a4968faae670ba828089606dd
---

In a newly created React project, within the `src` directory, only these two files are necessary:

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