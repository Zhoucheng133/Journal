---
title: "Conditional rendering"
titleEn: "Conditional rendering"
order: 5
legacy: "/dev/react/5_条件判定"
hash: 73d30cf36530a83c95e3967329c1e7d08adfd720192d1c6c435aa51691871a3b
---

## Determine Whether to Render

There are only two possibilities: display or do not display.

```js
// App.js

var show=false;

function App() {
  // show==true显示，否则不显示
  return (
    <div>
      { show && <div>根据show的变量判断是否显示</div> }
    </div>
  );
}

export default App;

```

## Ternary Expression

Display A when the condition is `true`, and display B when the condition is `false`.

```js
// App.js

var loading=0;

function getContent(){
  if(loading==0){
    return <div>1</div>;
  }else if(loading==1){
    return <div>2</div>;
  }else if(loading==1){
    return <div>3</div>;
  }else{
    return <div>其它</div>;
  }
}

function App() {
  // show==true显示，否则不显示
  return (
    <div>
      { getContent() }
    </div>
  );
}

export default App;

```

## Complex Conditional Evaluation