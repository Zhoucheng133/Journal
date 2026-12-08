---
title: "Style Controls"
titleEn: "Styling components"
order: 9
legacy: "/dev/react/9_Style_Controls"
hash: f690f30668ae56eba0d865d2a67910f30cde62e1eb22a0c112b9413aef93b675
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