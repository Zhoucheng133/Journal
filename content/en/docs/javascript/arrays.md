---
title: Arrays
order: 3
legacy: /dev/javascript/3_数组
sourceHash: 66f20322d52421ab3e4752e962f5c7d9bfe61f8ecec1f260dd24fcd189906f83
---

`JavaScript`, for example:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
```

Here's some of the usual array methods.

**Note that the expression \\* below changes the array itself without a return value, which requires output or attribution**

This can be done if the modified array values need to be assigned to another variable or passed as parameters only:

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

`Filter`This method quickly filters out the variables that are needed:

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

`find`This way you can find a value in an array:

```js
var a=[1,2,3,4,5,6];
console.log(a.find(item => item>5))
// 输出结果为6
```

Note:

1. If there are multiple matches, you can only return to the first:

   ```js
   var a=[1,2,3,4,5,6];
   console.log(a.find(item => item>2))
   // 输出结果为3
   ```

2. If you don't find it, you will return.`undefind`

   ```js
   var a=[1,2,3,4,5,6];
   console.log(a.find(item => item>10))
   // 输出结果为undefind
   ```

## findIndex

`find`This way you can find a value in an array.**Subscript**：

```js
var a=[1,2,3,4,5,6];
console.log(a.findIndex(item => item>5))
// 输出结果为5
```

Note:

1. If there are multiple matches, you can only return to the first:
2. If you don't find it, you will return.**-1**

## inludes

`inlcudes`This method determines whether an array contains an object and includes returns`true`, does not include return`false`

```js
var a=[1,2,3,4,5,6];
console.log(a.includes(3))
// 输出为true
```

**Index Start Location**

```js
const arr = ["a", "b", "c"];

arr.includes("a", -100); // true
arr.includes("a", -2); // false
```

Note: Multiple parameters cannot be used in arrays:

```js
var a=[1,2,3,4,5,6];
console.log([1,2])
// 输出为false
```

If you want to judge whether multiple values are directly used`,`Separate:

```js
var a=[1,2,3,4,5,6];
console.log(1,2)
// 输出为true
```

## indexOf

`indexOf`Index of values that can be exported from an array

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
console.log(a.indexOf('hello world!'));
// 输出为1
```

Note: If this value does not exist, return**-1**

## concat

`concat`You can combine multiple arrays.

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
var b=[1, 2, 3, 4]
console.log(a.concat(b));
// 输出结果：[ 1, 'hello world!', 3.14, { name: 'zhouc' }, 1, 2, 3, 4 ]
```

Of course, it can also be fusions of non-numeric groups, for example:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}];
var b="hello js"
console.log(a.concat(b));
// 输出结果：[ 1, 'hello world!', 3.14, { name: 'zhouc' }, 'hello js' ]
```

## slice

`slice`Method used for splitting arrays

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

A reverse index can be used:

```js
var a=[1, "hello world!", 3.14, {name:'zhouc'}, 1, 2, 3, 4, 5, 6];
console.log(a.slice(-3, -1));
// 输出结果：[ 4, 5 ]
```

Note: **Includes initial index, excluding end index**

## map

`map`Method used to process all array values

```js
const array1 = [1, 4, 9, 16];
console.log(array1.map((x) => x * 2));
// 输出结果：[2, 8, 18, 32]
```

Attention.**Using the Map method needs to ensure that each value is of the same type**, to prevent errors:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.map((x) => x * 2));
// 输出结果：[2, 8, NaN, 32]
// 出现无法处理的问题
```

**Attention, the following approach will modify the array itself.**

## push*

`push`The method will add one at the end of the array**(or more)**Elements

```js
const array1 = [1, 4, "hello", 16];
array1.push("world!");
console.log(array1);
// 输出结果：[ 1, 4, 'hello', 16, 'world!' ]
```

`push`The method also has a return value, which returns the array in`push`Length after operation:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.push("world!"));
// 输出结果：5
```

## pop*

`pop`The method will remove the last element of the array

```js
const array1 = [1, 4, "hello", 16];
array1.pop();
console.log(array1);
// 输出结果：[ 1, 4, 'hello' ]
```

Of which,`pop`Method also has a return value, which returns the deleted elements:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.pop());
// 输出结果：16
```

## shift*

`shift`Method removes the first element of an array

```js
const array1 = [1, 4, "hello", 16];
array1.shift();
console.log(array1);
// 输出结果：[ 4, 'hello', 16 ]
```

Of which,`shift`Method also has a return value, which returns the deleted elements:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.shift());
// 输出结果：1
```

## unshift*

`unshift`Method adds one at the beginning of an array**(or more)**Elements

```js
const array1 = [1, 4, "hello", 16];
array1.unshift("javascript");
console.log(array1);
// 输出结果：[ 'javascript', 1, 4, 'hello', 16 ]
```

`unshift`The method also has a return value, which returns the array in`unshift`Length after operation:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.unshift("javascript"));
// 输出结果：5
```

## splice*

`splice`is a multifunctional approach with the following parameters:

```js
array.splice(start, deleteCount, item1, item2, ...)
```

- `start`: Start operation position
- `deleteCount`: length of deleted (if not necessary)
- `item`Elements: (if inserted)

### Insert Elements

```js
const array1 = [1, 4, "hello", 16];
array1.splice(3, 0, "javascript");
console.log(array1);
// 输出结果：[ 1, 4, 'hello', 'javascript', 16 ]
```

### Remove Element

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

Note: In general, if only one element is replaced, the direct value is sufficient:

```js
const array1 = [1, 4, "hello", 16];
array1[2]="hello, javascript";
// 对于只替换一个元素，这样写更易读
```

### Return value

`splice`Return content only if there are elements removed, or if no element is deleted, an empty array will be returned:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.splice(3, 0, "javascript"));
// 输出结果：[]
```

If there are elements removed, the deleted element (array) is returned:

```js
const array1 = [1, 4, "hello", 16];
console.log(array1.splice(1, 2));
// 输出结果：[ 4, 'hello' ]
```

## sort*

`sort`Method used to sort arrays:

### String Sorting

```js
const array1 = ["a", "c", "d", "b"];
array1.sort();
console.log(array1);
// 输出结果：[ 'a', 'b', 'c', 'd' ]
```

**Note that without adding any parameters,`sort`The method does not allow the number to be sorted:**

Uncorrect code:

```js
const array1 = [52, 5, 4, 21];
array1.sort();
console.log(array1);
// 输出结果：[ 21, 4, 5, 52 ]
```

### Custom Sort Rules

```js
array.sort(function(a,b){
  // ...
  return // ...
})
```

If the function returns value`<0`..and will...`a`Put it on.`b`In front, if`>0`♪ And then put ♪`a`Put it on.`b`The back, if...`=0`No change.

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

So the way to sort numbers should say this:

```js
const array1 = [52, 5, 4, 21];
array1.sort(function(a, b){
  return a - b;
});
console.log(array1);
// 输出结果：[ 4, 5, 21, 52 ]
```

`sort`The return value of the method is the array after sorting

## reverse*

`reverse`For inverting arrays:

```js
const array1 = [1, 4, "hello", 16];
array1.reverse();
console.log(array1);
// 输出结果：[ 16, 'hello', 4, 1 ]
```

`reverse`returns the value of an array after inverting
