---
title: "Style Controls"
order: 9
hash: 7b52e88e9a069c7f60b4d8c075feb35f900b0bc34f88e34f2bdf198ddd5c7113
---

## Static Styles

### Using CSS Style Sheets

```js
// App.js

import "./style/index.css";

function App() {

  return (
    <div className="main">
      Hello world!
    </div>
  );
}

export default App;
```


```css
/* index.css */

.main{
  color: red,
}
```

### Using JavaScript Variables

```js
// App.js

function App() {
  return (
    <div>
      <div style={style.divStyle}>红色字体部分</div>
    </div>
  );
}

const style = {
  // 注意css属性使用小驼峰命名
  divStyle: {
    color: 'red',
  }
}

export default App;

```

## Dynamic Styles

### Using Template Strings

```js
import { useState } from "react";
import "./style/index.css";

const [colorRed, setColorRed] = useState(false)

function App() {
  return (
    <div>
      <div className={ colorRed ? "red" : "default" }>红色字体部分</div>
    </div>
  );
  // 如果有多个类名:
  return (
    <div>
      <div className={ `default ${ colorRed ? "red" : "blue" } ` }>红色字体部分</div>
    </div>
  );
}

export default App;
```

### Using Third-Party Dependency Libraries

Using `classnames`:

```bash
npm install classnames

# Or use yarn
yarn add classnames
```

```js
import { useState } from "react";
import classNames from "classnames";
import "./style/index.css";

const [colorRed, setColorRed] = useState(false)

function App() {
  return (
    <div>
      <div className={ classNames("default", { colorRed ? "red" : "blue" }) }>红色字体部分</div>
    </div>
  );
}

export default App;
```