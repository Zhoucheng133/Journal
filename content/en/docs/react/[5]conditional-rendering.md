---
title: "Conditional Evaluation"
order: 5
hash: 80f398979582a49d62965af38bb15d3a9e04bec9c919e6d992fd03e492dcfb86
---

## Determine Whether to Render

There are only two possibilities: displayed or not displayed.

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

Display A when the condition is `true`, and display B when it is `false`.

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