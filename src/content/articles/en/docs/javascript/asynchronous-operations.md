---
title: Asynchronous operations
order: 2
legacy: /dev/javascript/2_异步处理
sourceHash: e7bcf46bc48326e898041da191944971baea933fee5ec14263ddcf6ca6f8e5d5
---

## Why would there be a walk?

Many of the approaches used in Javascript are staggered, for example:

```javascript
const response = axios.get("https://xxxx.com")
```

The code above is a network request operation, and it's a step-by-step operation, which means that its running does not affect the running of the main program.

At this point, there will be a question: how do I expect to implement the code for the walk-in operation before implementing the remaining codes of the main program?For example, the following operations:

```javascript
function httpRequest(){
  const response = axios.get("https://xxxx.com");
  return response;
}
```

The return value of this function is likely to be empty without considering the question of hiking, because`axios.get()`This one's not done yet.`response`No more value.

## Various uses

### Promise

`Promise`is the type of object, its nature and`int`, `double`Similar, representing the results of a walk-in operation, use`mdn web docs`That's what it says:

> **`Promise`** Object indicates the final completion (or failure) of the walk and the value of the result.

How about a name?`Promise`And?

`Promise`It's an object that can be created this way using a simple object method:

```js
new Promise(()=>{
  // ...
});
```

Here's the whole thing:

```js
new Promise((resolve, reject)=>{
  // 一般情况下执行内容...
}).catch((err)=>{
  // 出错的话...
}).finally(()=>{
  // 最后执行...
})
```

There are several parameters:

We'll follow up on the WAIT and async below.

- resolve
  Indicates the value to be returned as a result, which is generally used:

  ```js
  async function test(){
      const value=await new Promise((resolve)=>{
          resolve("Hello world!");
      });
      console.log(value);
  }
  test();
  // 输出: 
  // Hello world
  ```

- reject
  This means that one of the reasons for the error is to be thrown out, which can be used as follows:

  ```js
  async function test(){
      await new Promise((resolve,reject)=>{
          // resolve("Hello world!");
          reject("我故意的")
      }).catch((err)=>{
          console.log("错误原因: "+err);
      })
  }
  
  test();
  // 输出: 
  // 错误原因: 我故意的
  ```

### then

This post is part of our special coverage Global Voices 2011.**Pay attention to the need for resolve values to be executed**

```js
async function test() {
    new Promise((resolve, reject) => {
        console.log("Hello 1");
    }).then(() => {
		    // 没有resolve值，所以这里不会被执行
        console.log("Hello 2");
    })
}

test();
// 输出: 
// Hello 1
```

Yes.`then`Add arguments behind for receiving`resolve`Value:

```js
async function test() {
    new Promise((resolve, reject) => {
        console.log("Hello 1");
        resolve("Resolved!");
    }).then((value) => {
        console.log(value);
        console.log("Hello 2");
    })
}

test();
// 输出:
/*
Hello 1
Resolved!
Hello2
*/
```

### Async and await

When?`Promise`When used with a general code, such an operation is often required:

> I need to wait for the xx operation to be completed before we can do the next one!

That's how it works.`await`

`await`Can't be used alone, need to be with`async`It's a good idea.`async`Need to be added to a function, e.g.:

```js
async function httpRequest(){
  // ...
  await // ...
}
```

But pay attention.`await`There's one that needs to be taken from behind.`Promise实例`，`在先前的例子中，` axios.get()`就是一个`Promise' example.

But notice that in most cases JavaScript's code is sequentially executed, so the non-spacing code is imposed.`await`and`async`It'll be wrong or meaningless.

**The following actions are wrong.**：

```js
async function test(){
  await var a = "Hello world";
  console.log(a);
}

// 错误，await后面需要有表达式，并且无意义
```

```js
function plus(a,b){
  return a+b;
}
async function test(){
  var a = await plus(1,1);
  console.log(a);
}

// 无意义await和async
```

Let's see the real thing:

```js
async function httpRequest(){
  const response = await axios.get("https://xxxx.com");
  return response;
}
```
