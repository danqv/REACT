// 1. lấy một phần tử cần thiết
// import { myVar } from "./named.js";
// console.log(myVar);

// 2.chỉ lấy một số phần tử cần thiết
// import { myFunction, myVar } from "./named.js";
// console.log(myVar);
// myFunction();

//3. lấy tất cả
import * as name from "./named.js"
console.log(name.myVar);
name.myFunction();

