---
title: "Conditional rendering"
titleEn: "Conditional rendering"
order: 5
hash: b9da687260213c44e6b691be10013f9321a96e8c2f58912c1277a8ee761ee865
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

Display A if the condition is `true`, and display B if it is `false`.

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