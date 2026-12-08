---
title: "Type conversion and methods"
titleEn: "Type conversion and methods"
order: 1
legacy: "/dev/javascript/1_Type conversion and methods"
hash: c2dddc393c6ca15f4b7cfc3321b4d7690a44793d3ff2ecaf46e808303b9d9770
---

## JSON-Related Content

### Convert JSON to String

**Generally used for storing information, such as `localStorage`**

```js
var jsonObject = { "name": "John", "age": 30, "city": "New York" };
var jsonString = JSON.stringify(jsonObject);
```

### Convert Strings to JSON

```js
var jsonString = '{"name": "John", "age": 30, "city": "New York"}';
var jsonObject = JSON.parse(jsonString);
```


**The `JSON.stringify()` and `JSON.parse()` methods can also convert arrays.**

## Number-Related

### Floating-Point to Integer Conversion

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

### Generate Random Numbers

```js
console.log(Math.random());
// 生成一个0～1（不包含1）的随机数，浮点类型
```


**To generate a random number within a range**

```js
var max=100;
console.log(Math.random()*max);
// 生成一个0～100（不含100）的随机数，浮点类型
console.log(Math.floor(Math.random()*max));
// 生成一个0～100（不含100）的随机数，整数类型
console.log(Math.random()*max+100);
// 生成一个100～200（不含200）的随机数，浮点类型
```

### Retain Fixed-Length Decimals

```js
var a=3.14159;
console.log(a.toFixed(2));	// 输出3.14
```

### Convert Number to String

```js
var a=3.14;
console.log("PI="+(a.toString()+15));	// 输出PI=3.1415，四舍五入
```

### Some Commonly Used Numbers

- `Math.E`: The base of the natural logarithm, e
- `Math.PI`: Pi

### Common Methods

- `Math.abs(x)`: Absolute value
- `Math.max(array)`: Returns the maximum value
- `Math.min(array)`: Returns the minimum value
- `Math.round(x)`: Rounds a number to an integer
- `Math.floor(x)`: Rounds a number down to the nearest integer
- `Math.ceil(x)`: Rounds a number up to the nearest integer

## String-Related Content

### Converting Strings to Numbers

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


**Note: All the methods above will ignore non-numeric parts.**

```js
var str="123你好";
console.log(parseInt(str));	// 输出123
```


**Note: If the string does not start with a number, `NaN` will be returned.**

```js
var str="你好123";
console.log(parseInt(str));	// 输出NaN
```


Therefore, it is recommended to use the following method to prevent errors:

```js
var str = "Hello123";
var num = parseFloat(str);
if (!isNaN(num)) {
  console.log("转换成功: " + num);
} else {
  console.log("无法转换为数字");
}
```

### Common Methods

- `String.at(x)`: Returns a specific character in the string, starting from index 0. You can use `-` to refer to characters from the end.
- `String.concat(s1, s2)`: Returns a new string formed by concatenating two strings.
- `String.endsWith(s)`: Returns `true` or `false` depending on whether the string ends with the character (or string) `s`.
- `String.includes(s)`: Returns `true` or `false` depending on whether the string contains the character (or string) `s`.
- `String.indexOf(s)`: Returns the index of the first occurrence of the character (or string) `s` in the string.
- `String.repeat(x)`: Returns a new string with the original string repeated `x` times.
- `String.replace(s1, s2)`: Returns a new string where the **first** occurrence of `s1` is replaced by `s2`.
- `String.replaceAll(s1, s2)`: Returns a new string where **all** occurrences of `s1` are replaced by `s2`.
- `String.slice(x1, x2)`: Returns a substring from index `x1` to index `x2`.
- `String.startsWith(s)`: Returns `true` or `false` depending on whether the string starts with the character (or string) `s`.
- `String.substring(x1, x2)`: Returns a substring from index `x1` to index `x2`.
- `String.toLowerCase()`: Returns a string with all characters in lowercase.
- `String.toUpperCase()`: Returns a string with all characters in uppercase.

**Difference between `slice()` and `substring()`**

- `substring()` treats any negative value as `0`, while `slice()` interprets it as the number of characters from the end.
- `substring()` automatically reverses the order if given invalid indices, so there is no distinction between `start` and `end`. In contrast, `slice()` strictly follows the order; reversing the indices will return an empty string.