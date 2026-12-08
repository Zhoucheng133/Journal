---
title: Type conversion and methods
order: 1
legacy: /dev/javascript/1_类型转换和方法
sourceHash: c2dddc393c6ca15f4b7cfc3321b4d7690a44793d3ff2ecaf46e808303b9d9770
---

## JSON-related

### JSON TO STRENGTH

**Commonly used to store information, e.g.`localstorage`**

```js
var jsonObject = { "name": "John", "age": 30, "city": "New York" };
var jsonString = JSON.stringify(jsonObject);
```

### String to JSON.

```js
var jsonString = '{"name": "John", "age": 30, "city": "New York"}';
var jsonObject = JSON.parse(jsonString);
```

**`JSON.stringify`Methodology`JSON.parse`You can also convert arrays.**

## Number's Related

### Floating Point Integer

```js
var floatNumber = 3.6;
// 四舍五入方法
var roundedIntNumber = Math.round(floatNumber);	// 3
// 保留整数方法
var intNumber = Math.floor(floatNumber);	// 4
var floatNumber = 3.1;
// 向上取整
intNumber = Math.ceil(floatNumber);	// 4
```

### Generate random numbers

```js
console.log(Math.random());
// 生成一个0～1（不包含1）的随机数，浮点类型
```

**If you want to generate random numbers in range**

```js
var max=100;
console.log(Math.random()*max);
// 生成一个0～100（不含100）的随机数，浮点类型
console.log(Math.floor(Math.random()*max));
// 生成一个0～100（不含100）的随机数，整数类型
console.log(Math.random()*max+100);
// 生成一个100～200（不含200）的随机数，浮点类型
```

### Keep fixed length decimals

```js
var a=3.14159;
console.log(a.toFixed(2));	// 输出3.14
```

### Number to String

```js
var a=3.14;
console.log("PI="+(a.toString()+15));	// 输出PI=3.1415，四舍五入
```

### Some commonly used numbers

- `Math.E`Base of natural logee
- `Math.PI`Circle rate:

### Usual methods

- `Math.abs(x)`: Absolute value
- `Math.max(array)`: take maximum value
- `Math.min(array)`: take the minimum value
- `Math.round(x)`Rounded to integer
- `Math.floor(x)`: remove one number down
- `Math.ceil(x)`: Take a number up

## String Related

### Spring turns Number.

```js
var str="123";
var num = parseInt(str);	// 存储为整数123
```

```js
var str = "3.14";
var num = parseFloat(str);	// 存储为浮点数字3.14
```

```js
var floatNumber = 3.9;
var intNumber = parseInt(floatNumber);	// 注意，这样会向下取整，存储为整数3
```

```js
var str = "42.42";
var num = Number(str);	// 存储为浮点数字42.42
```

**Attention, all methods above will ignore the non-digital component.**

```js
var str="123你好";
console.log(parseInt(str));	// 输出123
```

**Watch out if it doesn't start with a number.`NaN`**

```js
var str="你好123";
console.log(parseInt(str));	// 输出NaN
```

It is therefore recommended that the following methods be used to prevent errors:

```js
var str = "Hello123";
var num = parseFloat(str);
if (!isNaN(num)) {
  console.log("转换成功: " + num);
} else {
  console.log("无法转换为数字");
}
```

### Usual methods

- `String.at(x)`: returns a bit of the string, starting with 0, available`-`That means starting with the last one.
- `String.concat(s1, s2)`: return the new string from which two strings are linked
- `String.endsWith(s)`: Returns whether the string is in a character (string)`s`It's the end.`true`&`false`
- `String.includes(s)`: returns whether the string contains a character (string)`s`，`true`&`false`
- `String.indexOf(s)`: return string, character (string)`s`Location index value (place first encountered from scratch)
- `String.repeat(x)`: Return string repeated`x`Numbers
- `String.replace(s1, s2)`: return the new string, put the original string in**First**`s1`Replace character (string) with`s2`
- `String.replaceAll(s1, s2)`: return the new string, put the original string in**All of it.**`s1`Replace character (string) with`s2`
- `String.slice(x1, x2)`: Return string intercept from index`x1`To Index`x2`String
- `String.startsWith(s)`: Returns whether the string is in a character (string)`s`It's the beginning.`true`&`false`
- `String.substring(x1, x2)`: Return string intercept from index`x1`To Index`x2`String
- `String.toLowerCase()`: Returns all lowercase strings
- `String.toUpperCase()`: Return all uppercase strings

**`slice()`and`substring()`Differences in methodology**

- `substring()`Consider all negative numbers`0`and`slice()`is understood to be the penultimate characters
- `substring()`It automatically reverses the order, so it doesn't exist.`start`and`end`distinction, and`slice()`Strictly follow, returns empty strings if the order is reversed
