---
title: "File Structure"
titleEn: "Project structure"
order: 2
legacy: "/dev/react/2_File Structure"
hash: 41d03abe6d195834d98d1d7e72e92d9bb129245f03e4807834a3c42cebac14a3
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