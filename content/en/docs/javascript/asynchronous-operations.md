---
title: "Asynchronous Processing"
titleEn: "Asynchronous operations"
order: 2
legacy: "/dev/javascript/2_异步处理"
hash: e7bcf46bc48326e898041da191944971baea933fee5ec14263ddcf6ca6f8e5d5
---

## Why Asynchronous Operations Exist

Many methods in JavaScript use asynchronous processing. For example:

```javascript
const response = axios.get("https://xxxx.com")
```


The code above performs a network request, which is an asynchronous operation. This means its execution does not block the main program's flow.

This raises a question: How can I ensure that the asynchronous operation completes before executing the rest of the main program? Consider the following scenario:

```javascript
function httpRequest(){
  const response = axios.get("https://xxxx.com");
  return response;
}
```


If we ignore the asynchronous nature of this code, the function might return an empty value because `axios.get()` has not yet completed when it returns `response` (which hasn't been assigned a value).

## Various Usage Scenarios

### Promise

`Promise` is an object type, similar to `int` or `double`, that represents the result of an asynchronous operation. As stated on [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise):

> A **`Promise`** object represents a promise that an asynchronous operation will eventually complete (or fail), along with its resulting value.

So, what exactly constitutes a `Promise`?

A `Promise` is an object that can be created using simple object methods like this:

```js
new Promise(()=>{
  // ...
});
```


Here’s the complete usage example:

```js
new Promise((resolve, reject)=>{
  // 一般情况下执行内容...
}).catch((err)=>{
  // 出错的话...
}).finally(()=>{
  // 最后执行...
})
```


This involves several parameters:

The use of `await` and `async` will be covered in later sections.

- `resolve`
  Specifies the value to return upon successful completion, typically used as follows:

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


- `reject`
  Indicates that an error should be thrown, which can be used like this:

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

Indicates what needs to be executed after the Promise. **Note that a resolve value is required for execution.**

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


You can add parameters after `then` to receive the value of `resolve`:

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

### async and await

When using `Promise` alongside regular code, you often need to perform operations like this:

> I need to wait for operation xxx to complete before executing the following steps!

This is where `await` comes into play.

`await` cannot be used on its own; it must be paired with `async`. The `async` keyword should be added to a function, as shown below:

```js
async function httpRequest(){
  // ...
  await // ...
}
```


However, note that `await` must be followed by a `Promise instance`. In the previous example, `axios.get()` is a `Promise` instance.

It's also important to remember that JavaScript code typically executes sequentially in most cases. Therefore, forcibly adding `await` and `async` to non-asynchronous code will result in errors or have no meaningful effect.

**The following examples are incorrect**:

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


Let's look at the correct approach:

```js
async function httpRequest(){
  const response = await axios.get("https://xxxx.com");
  return response;
}
```