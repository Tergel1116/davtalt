// ["🥩", "🌾", "🥔", "🥕", "🥬"] array iin length iig ol.

// let huns = ["🥩", "🌾", "🥔", "🥕", "🥬"];
// console.log(huns.length);
// 10 urttai number array uusge.
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// console.log(numbers);
// 5 urttai string array uusge.
// let stringArray = [
//   "first",
//   "second",
//   "third",
//   "fourth",
//   "fifth",
//   "sixth",
//   "seventh",
//   "eigth",
//   "ninth",
//   "tenth",
// ];
// console.log(stringArray);
// Массивын эхний ба сүүлийн элементийг харуул. [1,2,3,4,5,6,7]
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let num1 = num[0];
// let num2 = num[num.length - 1];
// console.log(num1, num2);

// Тодорхой элемент массив дотор байгаа эсэхийг шалга. (string array, ['ford', "toyota", "mercedes", " chevrolet ", "tesla", "byd"])
// let stringArray = ["ford", "toyota", "mercedes", "chevrolet", "tesla", "byd"];
// let text = "byd";

// for (let i = 0; i < stringArray.length; i++) {
//   //   console.log(stringArray[i]);
//   if (stringArray[i] === text) {
//     console.log("YES", text);
//   } else {
//     console.log("NO");
//   }
// }

// Массив дахь хамгийн их тоог ол. (number array , [1,2,3,4,5,6,7])

// let numberArray = [1, 2, 3, 4, 5, 6, 7];
// let max = numberArray[0];
// for (let i = 1; i < numberArray.length; i++) {
//   //   console.log(i);
//   if (numberArray[i] > max) {
//     max = numberArray[i];
//   }
// }
// console.log(max);
// Массив дахь хамгийн бага тоог ол. (number array, [1,2,3,4,5,6,7])
// let numberArray1 = [1, 2, 3, 4, 5, 6, 7];
// let low = numberArray1[0];
// for (let i = 1; i < numberArray1.length; i++) {
//   //   console.log(i);
//   if (numberArray1[i] < low) {
//     low = numberArray[i];
//   }
// }
// console.log(low);
// Зөвхөн тэгш тоонуудыг шүүн гарга. (number array, [1,2,3,4,5,6,7])

// let numberArray = [1, 2, 3, 4, 5, 6, 7];

// for (let i = 0; i < numberArray.length; i++) {
//   if (numberArray[i] % 2 == 0) {
//     console.log(numberArray[i]);
//   }
// }

// Тодорхой тоо массив дотор хэдэн удаа орсныг тоол. (number array, [ 2,3 , 1,6,7,10,11,2] , 2 )

// let numberArray = [2, 3, 1, 6, 7, 10, 11, 2, 11];
// let count = 0;
// let target = 11;

// for (let i = 0; i < numberArray.length; i++) {
//   if (numberArray[i] === target) {
//     count++;
//   }
// }
// console.log(count);

// Бүх тоонуудыг 2 дахин үржүүлсэн шинэ массив үүсгэ. (number array, [1,2,3,4,5,6,7])

// let numberArray = [1, 2, 3, 4, 5, 6, 7];
// // console.log(numberArray);
// for (let i = 0; i < numberArray.length; i++) {
//   //   console.log(numberArray[i]);
//   let max = numberArray[i] * 2;
//   console.log(max);
// }

// // Бүх үгсийг том үсгээр (uppercase) болго. ([a, b, c, d, e ,f])

// let stringArray = ["a, b, c, d, e, f"];

// for (let i = 0; i < stringArray.length; i++) {
//   stringArray[i] = stringArray[i].toUpperCase();
// }

// console.log(stringArray);

// Бүх үгсийг жижиг үсгээр (lowercase) болго. ([A,B,C,D,E,T,Y,I,O,F])
// let stringArray = ["A, B, C, D, E, T, Y, I, O, F"];

// for (let i = 0; i < stringArray.length; i++) {
//   stringArray[i] = stringArray[i].toLowerCase();
// }

// console.log(stringArray);

// 2dahi bodlogo

// 1.“a” үсэг агуулсан үгсийн тоо ["apple", "pear", "grape", "kiwi"]

// let stringArray = ["apple", "pear", "grape", "kiwi"];
// let count = 0;
// let target = "a";

// for (let i = 0; i < stringArray.length; i++) {
//   if (stringArray[i].includes(target)) {
//     count++;
//   }
// }
// console.log(count);
// 2.Эхний үгтэй ижил урттай бүх үгийг буцаа. ["hi", "to", "see", "me", "go"] -> ["hi", "to", "me", "go"]

// let stringArray = ["hi", "to", "see", "me", "go"];
// let urt = stringArray[0].length;
// let count = [];
// let d = 0;
// for (let i = 0; i < stringArray.length; i++) {
//   if (stringArray[i].length === urt) {
//     count[d] = stringArray[i];
//     d++;
//   }
// }
// console.log(count);

//3. Массив дахь хамгийн урт үгийг ол. ["apple", "banana", "kiwi"]

// let stringArray = ["apple", "banana", "kiwi"];
// let longest = stringArray[0];

// for (let i = 0; i < stringArray.length; i++) {
//   if (stringArray[i].length > longest.length) {
//     longest = stringArray[i];
//   }
// }
// console.log(longest);

//4. Массив дотор байгаа "" буюу хоосон string-ийг хас. ["hi", "", "world", "", "js"]

// let stringArray = ["hi", "", "world", "", "js"];
// let hassan = [];
// let sum = "";
// let num = 0;
// for (let i = 0; i < stringArray.length; i++) {
//   if (stringArray[i] !== sum) {
//     hassan[num] = stringArray[i];
//     num++;
//   }
// }
// console.log(hassan);
// 5.Шинэ массив үүсгээд элементийг урвуу дарааллаар байрлуул. [1, 2, 3, 4]

// let numberArray = [1, 2, 3, 4];
// let reverse = [];
// let a = 0;

// for (let i = numberArray.length - 1; i >= 0; i--) {
//   reverse[a] = numberArray[i];
//   a++;
// }
// console.log(reverse);

//6. Array-ийн элементүүдийг урвуулан бичих (let nums= [1,2,5,6,9,120])

// let numberArray = [1, 2, 5, 6, 9, 120];
// console.log(numberArray.reverse());

// 7.Сөрөг тоонуудыг 0 болгон солино уу. (let nums = [1,2,5,6,9,120,-2,-3])

// let numberArray = [1, 2, 5, 6, 9, 120, -2, -3];
// let reverse = [];
// let a = 0;

// for (let i = 0; i <= numberArray.length; i++) {
//   // console.log(numberArray[i]);
//   if (numberArray[i] < 0) {
//     numberArray[i] = a;
//   }
// }
// console.log(numberArray);

// 8.Тодорхой элементийн index-ийг ол. (let nums = [1,2,5,6,9,120,-2,-3], 5)

// 9.Хоёр дахь хамгийн их тоог ол.

// 10.Үг бүрийн эхний 3 үсгийг агуулсан шинэ массив үүсгэ.

// 11.Массив дахь бүх үгний нийт тэмдэгтийн тоог тоол.

// 12.Массив доторх бүх элементүүдийн дундажийг ол.

// 13.0-р төгсдөг бүх тоог устга. (let nums = [10,2,50, 6,90,120,-2,-3])
