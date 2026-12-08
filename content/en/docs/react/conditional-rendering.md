---
title: Conditional rendering
order: 5
legacy: /dev/react/5_条件判定
sourceHash: 73d30cf36530a83c95e3967329c1e7d08adfd720192d1c6c435aa51691871a3b
---

## To determine whether or not to render

Only show and do not show two situations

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

## Triple expression

In Conditional`true`Show A, condition is`false`Show B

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

## Complicated conditionality determination
