---
title: "File Structure"
order: 2
hash: 48d632a2f9d4f8f30ecf893a5aec54ae437411249e3fe40f0c310ea4b2bd7780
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