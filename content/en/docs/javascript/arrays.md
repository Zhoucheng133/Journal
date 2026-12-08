---
title: "Arrays"
titleEn: "Arrays"
order: 3
legacy: "/dev/javascript/3_数组"
hash: 66f20322d52421ab3e4752e962f5c7d9bfe61f8ecec1f260dd24fcd189906f83
---

Arrays in `JavaScript` can contain multiple values of different types, for example:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
```


Below are some commonly used array methods.

**Note:** Methods marked with an asterisk (*) modify the array itself, while those without an asterisk return a value that needs to be output or assigned.

If you need to assign the modified array to another variable or pass it as a parameter, you can do so like this:

```js
// 以reverse方法为例，reverse方法会修改数组本身
const array1 = [1, 4, "hello", 16];
var array2 = array1.slice().reverse();
console.log(array1);
// 原始的array1没有改变
console.log(array2);
// 输出结果：
// [ 1, 4, 'hello', 16 ]
// [ 16, 'hello', 4, 1 ]
```

## filter

The `filter` method allows you to quickly select the variables you need:

```js
var a=["hello world!", "hello js", "testString"];
a=a.filter(function(item){
    return item.includes("hello")
});
// 等同于 a = a.filter(item => item.includes("hello"));
console.log(a);
// 输出结果：[ 'hello world!', 'hello js' ]
```

## find

The `find` method can locate a specific value within an array:

```js
var a=[1,2,3,4,5,6];
console.log(a.find(item => item>5))
// 输出结果为6
```


Note:

1. If there are multiple matches, only the first one will be returned:

   ```js
   var a=[1,2,3,4,5,6];
   console.log(a.find(item => item>2))
   // 输出结果为3
   ```


2. If no match is found, it will return `undefind`.

   ```js
   var a=[1,2,3,4,5,6];
   console.log(a.find(item => item>10))
   // 输出结果为undefind
   ```

## findIndex

The `find` method can locate the **index** of a specific value in an array:

```js
var a=[1,2,3,4,5,6];
console.log(a.findIndex(item => item>5))
// 输出结果为5
```


Note:

1. If there are multiple matches, only the first one will be returned:
2. If no match is found, it will return **-1**.

## includes

The `includes` method checks whether an array contains a specific object. It returns `true` if the object is present and `false` otherwise.

```js
var a=[1,2,3,4,5,6];
console.log(a.includes(3))
// 输出为true
```


**Starting index position**

```js
const arr = ["a", "b", "c"];

arr.includes("a", -100); // true
arr.includes("a", -2); // false
```


Note: Multiple parameters cannot be used with an array:

```js
var a=[1,2,3,4,5,6];
console.log([1,2])
// 输出为false
```


To check for multiple values, simply separate them with a comma (`,`):

```js
var a=[1,2,3,4,5,6];
console.log(1,2)
// 输出为true
```

## indexOf

`indexOf` can return the index of a value within an array.

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
console.log(a.indexOf('hello world!'));
// 输出为1
```


Note: If the value does not exist, it returns **-1**.

## concat

`concat` can concatenate multiple arrays.

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
var b=[1, 2, 3, 4]
console.log(a.concat(b));
// 输出结果：[ 1, 'hello world!', 3.14, { name: 'zhouc' }, 1, 2, 3, 4 ]
```


Of course, it can also concatenate non-array values, like this:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
var b="hello js"
console.log(a.concat(b));
// 输出结果：[ 1, 'hello world!', 3.14, { name: 'zhouc' }, 'hello js' ]
```

## slice

The `slice` method is used to split an array.

```js
array.slice(startIndex, endIndex)
// startIndex: 开始的索引
// endIndex: 结束的索引
```


```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}, 1, 2, 3, 4, 5, 6];
console.log(a.slice(2, 5));
// 输出结果：[ 3.14, { name: 'zhouc' }, 1 ]
```


Negative indices can be used:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}, 1, 2, 3, 4, 5, 6];
console.log(a.slice(-3, -1));
// 输出结果：[ 4, 5 ]
```


Note: **Includes the start index, but excludes the end index.**

## map

The `map` method is used to process all values in an array.

```js
const array1 = [1, 4, 9, 16];
console.log(array1.map((x) => x * 2));
// 输出结果：[2, 8, 18, 32]
```


Note that **using the `map` method requires ensuring that each value has the same type** to prevent errors:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.map((x) => x * 2));
// 输出结果：[2, 8, NaN, 32]
// 出现无法处理的问题
```


**Note that the following method will modify the array itself.**

## push*

The `push` method adds one or more elements to the end of an array.

```js
const array1 = [1, 4, "hello", 16];
array1.push("world!");
console.log(array1);
// 输出结果：[ 1, 4, 'hello', 16, 'world!' ]
```


The `push` method also returns a value: the length of the array after the `push` operation.

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.push("world!"));
// 输出结果：5
```

## pop*

The `pop` method removes the last element from an array.

```js
const array1 = [1, 4, "hello", 16];
array1.pop();
console.log(array1);
// 输出结果：[ 1, 4, 'hello' ]
```


Additionally, the `pop` method returns a value: it returns the removed element.

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.pop());
// 输出结果：16
```

## shift*

The `shift` method removes the first element from an array.

```js
const array1 = [1, 4, "hello", 16];
array1.shift();
console.log(array1);
// 输出结果：[ 4, 'hello', 16 ]
```


Additionally, the `shift` method returns a value: it returns the removed element.

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.shift());
// 输出结果：1
```

## unshift*

The `unshift` method adds one or more elements to the beginning of an array.

```js
const array1 = [1, 4, "hello", 16];
array1.unshift("javascript");
console.log(array1);
// 输出结果：[ 'javascript', 1, 4, 'hello', 16 ]
```


The `unshift` method also returns a value: the length of the array after the `unshift` operation.

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.unshift("javascript"));
// 输出结果：5
```

## splice*

`splice` is a versatile method with the following parameters:

```js
array.splice(start, deleteCount, item1, item2, ...)
```


- `start`: The position where the operation begins
- `deleteCount`: The number of elements to delete (use 0 if no deletion is needed)
- `item`: The element to insert (if applicable)

### Insert Elements

```js
const array1 = [1, 4, "hello", 16];
array1.splice(3, 0, "javascript");
console.log(array1);
// 输出结果：[ 1, 4, 'hello', 'javascript', 16 ]
```

### Delete Elements

```js
const array1 = [1, 4, "hello", 16];
array1.splice(1, 2);
console.log(array1);
// 输出结果：[ 1, 16 ]
```

### Replace Elements

```js
const array1 = [1, 4, "hello", 16];
array1.splice(2, 1, "hello, javascript");
console.log(array1);
// 输出结果：[ 1, 4, 'hello, javascript', 16 ]
```


Note: Generally, if you are only replacing a single element, direct assignment is sufficient:

```js
const array1 = [1, 4, "hello", 16];
array1[2]="hello, javascript";
// 对于只替换一个元素，这样写更易读
```

### Return Value

`splice` only returns a value when elements are deleted. If no elements are deleted, it returns an empty array:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.splice(3, 0, "javascript"));
// 输出结果：[]
```


When elements are deleted, it returns the deleted elements (as an array):

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.splice(1, 2));
// 输出结果：[ 4, 'hello' ]
```

## sort*

The `sort` method is used to sort an array:

### String Sorting

```js
const array1 = ["a", "c", "d", "b"];
array1.sort();
console.log(array1);
// 输出结果：[ 'a', 'b', 'c', 'd' ]
```


**Note: Without any additional parameters, the `sort` method cannot sort numbers:**

⚠️Incorrect code:

```js
const array1 = [52, 5, 4, 21];
array1.sort();
console.log(array1);
// 输出结果：[ 21, 4, 5, 52 ]
```

### Custom Sorting Rules

```js
array.sort(function(a,b){
  // ...
  return // ...
})
```


If the function's return value is `<0`, then `a` will be placed before `b`; if it is `>0`, then `a` will be placed after `b`; and if it is `=0`, their order remains unchanged.

```js
var returnVal=function(a,b);
if(returnVal<0){
  // [..., a, b, ...]
}else if(returnVal>0){
  // [..., b, a, ...]
}else{
  // 保持原来顺序
}
```


Therefore, the method for sorting numbers should be written as follows:

```js
const array1 = [52, 5, 4, 21];
array1.sort(function(a, b){
  return a - b;
});
console.log(array1);
// 输出结果：[ 4, 5, 21, 52 ]
```


The return value of the `sort` method is the sorted array.

## reverse*

The `reverse` method is used to reverse an array:

```js
const array1 = [1, 4, "hello", 16];
array1.reverse();
console.log(array1);
// 输出结果：[ 16, 'hello', 4, 1 ]
```


The return value of `reverse` is the reversed array.