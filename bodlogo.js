// 1. Доторх үгсийг урвуу болгох
// Эхний болон сүүлийн үгийг өөрчлөхгүй.
// Жишээ:
// Оролт: "JavaScript бол үнэхээр сонирхолтой хэл"
// Гаралт: "JavaScript лоб рээхнеүн йотлохронис хэл"

// const word = "JavaScript бол үнэхээр сонирхолтой хэл";

// let words = word.split(" ");

// for (let i = 0; i < words.length - 1; i++) {
//   words[i] = words[i].split("").reverse().join("");
// }
// console.log(words.join(" "));
// let s = "JavaScript бол үнэхээр сонирхолтой хэл";

// let words = s.split(" ");

// for (let i = 1; i < words.length - 1; i++) {
//   words[i] = words[i].split("").reverse().join("");
// }

// console.log(words.join(" "));

// 2. Өгүүлбэр дэх давтагдахгүй үсгүүдийг тоолох (том жижиг ялгахгүй)
// Зөвхөн a–z үсгийг тоолно.
// Оролт: "Сайн уу?"
// Гаралт: 4

// const countUniqueLetters = (text) => {
//   let counter = 0;
//   let uniqueLetters = {};
//   text = text.toLowerCase();
//   for (let char of text) {
//     const seenLetters = uniqueLetters[char];

//     if (char >= "a" && char <= "z") {
//       if (!seenLetters) {
//         uniqueLetters[char] = 1;
//         counter++;
//       } else {
//         delete uniqueLetters[char];
//         counter--;
//       }
//     }
//   }
//   console.log(uniqueLetters);
//   return counter;
// };
// console.log(countUniqueLetters("Sain uu"));

// 3. Давхардсан үсгүүдийг арилгаж дарааллыг хадгалах
// Оролт: "aabbccddeeff"
// Гаралт: "abcdef"

// const repeatedLetters = (text) => {
//   let repeatLetter = {};
//   let result = "";
//   for (let char of text) {
//     if (!repeatLetter[char]) {
//       result += char;
//       repeatLetter[char] = true;
//     }
//   }
//   return result;
// };
// console.log(repeatedLetters("aabbccddeeff"));

// 4. kebab-case → camelCase болгох
// Оролт: "hello-world-example"
// Гаралт: "helloWorldExample"

// const kebab = (text) => {
//   const word = text.split("-");
//   let camel = word[0];
//   for (let i = 1; i < word.length; i++) {
//     camel += word[i].charAt(0).toUpperCase() + word[i].slice(1);
//   }
//   return camel;
// };
// console.log(kebab("hello-world-example"));

// 5. Урт нь 4-өөс их бол дундах үсгүүдийг “*” болгох
// Эхний 2 ба сүүлийн 2 үлдэнэ.
// Оролт: "mongolia"
// Гаралт: "mo****ia"

// const word = (a) => {
//   if (a.length <= 4) return a;

//   let result = "";
//   for (let i = 0; i < a.length; i++) {
//     result += i < 2 || i >= a.length - 2 ? a[i] : "*";
//   }

//   return result;
// };
// console.log(word("mongolia"));

// 1. Объектын бүх key-үүдийг camelCase руу хөрвүүлэх
// Дотроо объект байвал тэрийг ч хөрвүүлнэ.

// 2. Объект доторх утгуудын төрлийг тоолох
// Тоо, стринг, boolean, массив, объект – тус бүр хэд байгааг тооцно.

// const countValueTypes = (obj) => {
//   const counts = { number: 0, string: 0, boolean: 0, array: 0, object: 0 };
//   for (const key in obj) {
//     if (obj.hasOwnProperty(key)) {
//       const value = obj[key];
//       if (typeof value === `number`) counts.number++;
//     }
//   }
// };

// 3. Объектыг Deep Freeze хийх
// Object.freeze()-ийг ашигла.

// 4. Тодорхой утгатай бүх key-ийг олох
// Давхар объектууд дундаас ч хайна.
// Жишээ: утга нь "admin" бол "role": "admin" гэх бүх key-г буцаах.

// 5. Объектын key ба value-г сольж шинэ объект үүсгэх
// Жишээ: { a: 1, b: 2 } → { 1: "a", 2: "b" }

// 1. Массив доторх сөрөг тоонуудыг устгаж шинэ массив гаргах
// for, while г.м callback бус аргаар.

// 2. Массивыг дахин давтагдахааргүй болгох
// Set ашиглаж болохгүй.

// 3. Хоёр массивыг нийлүүлээд давхардлыг арилгах
// callback function (map/filter) ашиглахгүй.

// 4. Массив доторх хамгийн урт стрингийг олох

// 5. Массивыг эрэмбэлэх sortl

// 1. Тооноос бүрдэх массивыг квадрат болгон буцаах (map)
// Оролт: [1, 2, 3] → [1, 4, 9]

// let numbers = [1, 2, 3];
// const withMap = numbers.map((value) => value * value);
// console.log(withMap);

// 2. Сөрөг тоонуудыг шүүх (filter)
// Оролт: [1, -3, 4, -2] → [1, 4]

// let numbers = [1, -3, 4, -2];
// const withFilter = numbers.filter((value) => value >= 0);
// console.log(withFilter);

// 3. Массивын нийлбэрийг олох (reduce)
// Оролт: [5, 10, 3] → 18

// let numbers = [5, 10, 3];
// const withReduce = numbers.reduce((acc, value) => (acc += value), 0);
// console.log(withReduce);

// 4. Объектуудын массивыг нэрcийн жагсаалт болгож хувиргах
// map ашиглана.
// Жишээ:
// [{name: "Bold"}, {name: "Suren"}] → ["Bold", "Suren"]

// let names = [{ name: "Bold" }, { name: "Suren" }];
// const withMap = names.map((value) => value.name);
// console.log(withMap);

// 5. Массив доторх үгсийн уртын нийлбэрийг ол (reduce)
// Оролт: ["hi", "hello", "mongolia"]
// Гаралт: 2 + 5 + 8 = 15

// let words = ["hi", "hello", "mongolia"];
// const withReduce = words.reduce((acc, value) => acc + value.length, 0);
// console.log(withReduce);

// MAP (10 бодлого)

//1. Тоон массивыг квадратласан шинэ массив болго.

// let numbers = [1, 2, 3, 4, 5];
// const num = numbers.map((value) => value * value);
// console.log(num);

//2. Тоонуудыг “тэгш” эсвэл “сондгой” гэсэн стринг болгон хувирга.

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const num = numbers.map((value) => (value % 2 == 0 ? "tegsh" : "sondgoi"));
// console.log(num);

//3. Объектын массив дотроос зөвхөн name утгуудын массив үүсгэ.

// let people = [
//   {
//     name: "asd",
//     age: 21,
//   },
//   {
//     name: "dsa",
//     age: 23,
//   },
// ];
// const objectToMassive = people.map((value) => value.name);
// console.log(objectToMassive);

//4. Наснуудын массиваас 2025 он дээр үндэслэн төрсөн жилүүдийн массив гарга.
// const ages = [22, 34, 18, 21];
// const years = ages.map((value) => new Date().getFullYear() - value);
// console.log(years);

//5. Стринг бүрийн эхний үсгийг том болго.

// const words = ["banana", "apple", "grape"];

// const firstLetter = words.map(
//   (value) => value[0].toUpperCase() + value.slice(1)
// );
// console.log(firstLetter);

//6. Стринг массивыг тэдгээрийн уртын массив болгон хувирга.
// const words = ["apple", "banana", "kiwi"];
// const lengths = words.map((value) => value.length);
// console.log(lengths);

//7. Бүтээгдэхүүний массив дахь бүх үнэд 10% нэмсэн шинэ массив гарга.
// const prices = [1100, 1200, 1300];
// const highPrice = prices.map((value) => Math.round(value * 1.1));
// console.log(highPrice);

//8. Тоонуудыг “₮1,200” гэх мэт форматтай мөнгөн дүнгийн стринг болго.
// const numbers = [1200, 1500, 2000];
// const numbersToPrices = numbers.map((value) => `₮${value}`);
// console.log(numbersToPrices);

//9. Boolean утгуудыг “ТИЙМ” эсвэл “ҮГҮЙ” стринг болгон хувирга.
// const words = [22, 44, 33];
// const booleanWords = words.map((value) =>
//   typeof value === "number" ? "tiim" : "ugui"
// );
// console.log(booleanWords);

//10. firstName, lastName талбартай объектуудыг “lastName, firstName” стринг болгон хувирга.
// const names = [
//   { firstName: "asd", lastName: "dsa" },
//   { firstName: "qwe", lastName: "ewq" },
// ];
// const switchPosition = names.map(
//   (value) => `${value.lastName}, ${value.firstName}`
// );
// console.log(switchPosition);

// FILTER (10 бодлого)

//11. Массив дахь бүх сөрөг тоонуудыг шүүж хая.

// const numbers = [1, -4, 2, -9, -7];
// const noNegative = numbers.filter((value) => value > 0);
// console.log(noNegative);

//12. Урт нь 5-аас дээш бүх стрингийг үлдээ.
// const words = ["Banana", "Apple", "kiwi", "Orange", "Grape"];
// const overFive = words.filter((value) => value.length > 5);
// console.log(overFive);

//13. Хэрэглэгчдийн массиваас 18+ настай хэрэглэгчдийг шүүнэ.

// const ages = [17, 18, 24, 14, 32, 21];
// const overEighteen = ages.filter((value) => value > 18);
// console.log(overEighteen);

//14. Үнэ нь 5000-аас дээш бүтээгдэхүүнүүдийг шүүнэ.
// const prices = [5200, 4900, 3100, 6200];
// const overFiveK = prices.filter((value) => value > 5000);
// console.log(overFiveK);

//15. Массив дотроос зөвхөн тэгш тоонуудыг үлдээгээрэй.

// const numbers = [12, 15, 24, 63, 54];
// const onlyEven = numbers.filter((value) => value % 2 == 0);
// console.log(onlyEven);

//16. Оноо нь 80-аас дээш оюутнуудыг шүүнэ.

// const students = [
//   {
//     name: "Saraa",
//     grade: 78,
//   },
//   {
//     name: "Urnaa",
//     grade: 65,
//   },
//   {
//     name: "Tergel",
//     grade: 100,
//   },
// ];
// const overEighty = students.filter((value) => value.grade > 80);
// console.log(overEighty);

//17. “а” үсэг агуулсан бүх үгийг шүүнэ.

// const words = ["banana", "kiwi", "apple", "grape"];
// const containsA = words.filter((value) => value.includes("a"));
// console.log(containsA);

//18. filter ашиглан массивын давхардсан утгуудыг устга.

// const numbers = [1, 4, 2, 5, 2, 6, 1, 8];
// const notRepeated = numbers.filter((value, index, array) => {
//   return array.indexOf(value) === index;
// });
// console.log(notRepeated);

//19. Үнэн (truthy) утгуудыг үлдэж, бусдыг хая.

// const unen = [1, 4, 2, 6, 8, "7", "3", "2"];
// const truthy = unen.filter((value) => typeof value == "number");
// console.log(truthy);

//20. isActive = true объектуудыг шүүнэ.

// const people = [
//   { name: "Bold", isActive: true },
//   { name: "Bat", isActive: false },
//   { name: "Dorj", isActive: true },
// ];
// const trueOnly = people.filter((value) => value.isActive == true);
// console.log(trueOnly);

// REDUCE (10 бодлого)

//21. Тоон массивын нийлбэрийг ол.

// const numbers = [2, 4, 1, 6];
// const niit = numbers.reduce((value, acc) => value + acc);
// console.log(niit);

//22. Тоон массивын дунджийг reduce ашиглан ол.

// const numbers = [2, 4, 1, 6];
// const niit = numbers.reduce((value, acc) => value + acc);
// const niit2 = niit / numbers.length;
// console.log(niit2);

//23. Үгсийн массиваас үгийн давтамжийн объект үүсгэ.

// const words = ["apple", "banana", "apple", "kiwi", "banana", "apple"];
// const repeatCount = words.reduce((acc, word) => {
//   acc[word] = (acc[word] || 0) + 1;
//   return acc;
// }, {});
// console.log(repeatCount);

//24. Худалдан авалтын массивын нийт үнийг ол.

// const purchases = [
//   { item: "Apple", price: 100 },
//   { item: "Banana", price: 50 },
//   { item: "Milk", price: 200 },
// ];
// const last = purchases.reduce((value, sum) => value + sum.price, 0);
// console.log(last);

//25. Массивын хамгийн том утгыг reduce ашиглан ол.

// const numbers = [14, 42, 65, 34];
// const biggest = numbers.reduce((max, current) => {
//   return current > max ? current : max;
// }, numbers[0]);
// console.log(biggest);

//26. Массив дахь хамгийн урт стрингийг ол.

// const words = ["banana", "apple", "kiwi"];
// const longest = words.reduce((max, current) => {
//   return current.length > max.length ? current : max;
// }, words[0]);
// console.log(longest);

//27. Объектын массивыг ID-ээр нь объект болгон хувирга (id-тэй map).

// const people = [
//   { id: 1, name: "Alice", age: 22 },
//   { id: 2, name: "Bob", age: 25 },
//   { id: 3, name: "Charlie", age: 30 },
// ];
// const byId = people.reduce((acc, value) => {
//   acc[value.id] = value;
//   return acc;
// }, {});
// console.log(byId);

//28. Тоонуудаас нийлбэр, хамгийн их, хамгийн бага утгуудыг нэг reduce-ээр гарга.

// const numbers = [1, 4, 2, 5];
// const all = numbers.reduce(
//   (acc, value) => {
//     acc.niilber += value;
//     acc.ih = Math.max(acc.ih, value);
//     acc.baga = Math.min(acc.baga, value);
//     return acc;
//   },
//   { niilber: 0, ih: -Infinity, baga: Infinity }
// );
// console.log(all);

//29. Стринг массивыг нэг мөр болгон хооронд нь таслалтайгаар нэгтгэ.

// const words = ["banana", "apple", "grape"];
// const oneLine = words.reduce((acc, value) => acc + ", " + value);
// console.log(oneLine);

//30. Массив дахь эерэг ба сөрөг тоонуудын тоог нэг reduce дээр тоол.

// const numbers = [1, 5, -3, 5, -1, 0];
// const counted = numbers.reduce(
//   (acc, value) => {
//     acc.eyreg += value > 0;
//     acc.surug += value < 0;
//     acc.teg += value == 0;
//     return acc;
//   },
//   { eyreg: 0, surug: 0, teg: 0 }
// );
// console.log(counted);

// FIND (5 бодлого)

//31. Массив дотроос анхны сөрөг тоог ол.

// const numbers = [1, -5, 3, -6, -2, 5];
// const negativeNumber = numbers.find((value) => value < 0);
// console.log(negativeNumber);

//32. Хэрэглэгчдийн массиваас email таарах хэрэглэгчийг ол.

// const people = [
//   { name: "bat", email: "bat@email.com" },
//   { name: "nym", email: "nym@email.com" },
//   { name: "bold", email: "bold@email.com" },
// ];
// const findEmail = people.find((value) => value.email === "nym@email.com");
// console.log(findEmail);

//33. Бүтээгдэхүүний массиваас id тохирох бүтээгдэхүүнийг ол.

// const products = [
//   { id: 1, name: "Apple", price: 100 },
//   { id: 2, name: "Banana", price: 50 },
//   { id: 3, name: "Orange", price: 80 },
// ];
// const findById = products.find((value) => value.id === 2);
// console.log(findById);

//34. Урт нь 10-аас их анхны стрингийг ол.
// const words = ["123456789", "12345678", "12345678910"];
// const overTen = words.find((value) => value.length > 10);
// console.log(overTen);

//35. Үнэ нь 10000-аас дээш анхны бүтээгдэхүүнийг ол.

// const products = [
//   { id: 1, name: "Laptop", price: 15000 },
//   { id: 2, name: "Mouse", price: 5000 },
//   { id: 3, name: "Monitor", price: 12000 },
// ];
// const findOverTenK = products.find((value) => value.price > 10000);
// console.log(findOverTenK);

// SOME (5 бодлого)

//36. Массив дотор сөрөг тоо байгаа эсэхийг шалга.

// const numbers = [2, 5, -1, 4, -9];
// const isThereNegative = numbers.some((value) => value < 0);
// console.log(isThereNegative);

//37. Нэрсийн массив дотор “Admin” нэр байгаа эсэхийг some ашиглан шалга.

// const names = [
//   { name: "Admin", salary: 500 },
//   { name: "Employee", salary: 400 },
//   { name: "Manager", salary: 300 },
// ];
// const admin = names.some((value) => value.name === "Admin");
// console.log(admin);

//38. Бүтээгдэхүүнүүдийн дунд үнэгүй (price = 0) зүйл байгаа эсэх.

// const products = [
//   { id: 1, name: "Laptop", price: 15000 },
//   { id: 2, name: "Mouse", price: 0 },
//   { id: 3, name: "Monitor", price: 12000 },
// ];
// const free = products.some((value) => value.price === 0);
// console.log(free);

//39. Оюутнуудын дунд 90-аас дээш оноо авсан хүн байгаа эсэх.
// const students = [
//   { name: "Bat", score: 85 },
//   { name: "Nym", score: 92 },
//   { name: "Bold", score: 78 },
// ];
// const overNinethy = students.some((value) => value.score > 90);
// console.log(overNinethy);

//40. Стринг массив дотор хоосон стринг байгаа эсэх.

// const idunno = ["as", "asd", ""];
// const empty = idunno.some((value) => value === "");
// console.log(empty);

// EVERY (5 бодлого)

//41. Бүх тоонууд эерэг эсэхийг шалга.

// const numbers = [2, 5, 23, 45, -1];
// const allPositive = numbers.every((value) => value > 0);
// console.log(allPositive);

//42. Бүх хэрэглэгчид 18-аас дээш настай эсэх.

// const users = [
//   { name: "Bat", age: 20 },
//   { name: "Nym", age: 25 },
//   { name: "Bold", age: 18 },
// ];
// const eighteen = users.every((value) => value.age >= 18);
// console.log(eighteen);

//43. Бүх бүтээгдэхүүн price талбартай эсэх.

// const products = [
//   { id: 1, name: "Laptop", price: 15000 },
//   { id: 2, name: "Mouse", price: 5000 },
//   { id: 3, name: "Monitor", price: 12000 },
// ];
// const allHasPrice = products.every((value) => value.hasOwnProperty("price"));
// console.log(allHasPrice);

//44. Бүх стрингүүдийн урт 3-аас дээш эсэх.

// const words = ["asdf", "asdfgad", "as"];
// const overThree = words.every((value) => value.length > 3);
// console.log(overThree);

//45. Бүх boolean утга true эсэх.

// const booleans = [true, true, true];
// const check = booleans.every((value) => value === true);
// console.log(check);

// SORT (5 бодлого)

//46. Тоон массивыг өсөхөөр эрэмбэл.

// const numbers = [3, 5, 2, 6, 1];
// const up = numbers.sort((value, sort) => value - sort);
// console.log(up);

//47. Стринг массивыг цагаан толгойн дарааллаар эрэмбэл.

// const words = ["Banana", "Grape", "Apple"];
// const aToz = words.sort((value, sort) => value.localeCompare(sort));
// console.log(aToz);

//48. Объектын массивыг price-ээр нь өсөхөөр эрэмбэл.

// const products = [
//   { id: 1, name: "Laptop", price: 15000 },
//   { id: 2, name: "Mouse", price: 5000 },
//   { id: 3, name: "Monitor", price: 12000 },
// ];

// const lowToHigh = products.sort((a, b) => a.price - b.price);
// console.log(lowToHigh);

//49. Хэрэглэгчдийг name талбараар нь A–Z дарааллаар эрэмбэл.

// const users = [
//   { name: "Bat", age: 25 },
//   { name: "Anhaa", age: 22 },
//   { name: "Zold", age: 30 },
// ];
// const aToZ = users.sort((a, b) => a.name.localeCompare(b.name));
// console.log(aToZ);

//50. Огноонуудын массивыг earliest → latest дарааллаар эрэмбэл.

// const dates = ["2025-12-01", "2023-05-15", "2024-08-20"];
// const earliestToLatest = dates.sort((a, b) => new Date(a) - new Date(b));
// console.log(earliestToLatest);

// filter+map+reduce
// filter + map

// People array-аас 18 ба түүнээс дээш настай хүмүүсийн нэрийг шүүж гарга.
// const people = [
//   { name: "John", age: 17 },
//   { name: "Jane", age: 20 },
//   { name: "Jack", age: 18 },
// ];

// const overEighteen = people.filter((value) => value.age >= 18);
// console.log(overEighteen);

// // Үр дүн: ['Jane', 'Jack']

// // Зөвхөн эерэг тоонуудаар массив үүсгэ.
// const nums = [-5, 3, -1, 7, 0];

// const onlyPositive = nums.filter((value) => value > 0);
// console.log(onlyPositive);

// // Output: [3, 7]

// // 3 аас дээш тооны урттай элементүүдээр массив үүсгэ.

// const words = ["hi", "hello", "yo", "world"];
// const longerThanThree = words.filter((value) => value.length > 3);
// console.log(longerThanThree);

// // Output: ['hello', 'world']

// // Доорх array аас сондгой тоонуудыг 2 дахин ихэсгэсэн массив үүсгэ.

// const numbers = [1, 2, 3, 4, 5];
// const onlyOdd = numbers.filter((a) => a % 2 !== 0).map((a) => a * 2);
// console.log(onlyOdd);

// // Output: [2, 6, 10]

// // Pass хийсэн сурагдын firstname ийг нь upperCase болгосон array үүсгэ

// const students = [
//   { firstName: "John", lastName: "Doe", passed: true },
//   { firstName: "Jane", lastName: "Smith", passed: false },
//   { firstName: "Alice", lastName: "Jones", passed: true },
// ];

// const passedStudents = students
//   .filter((a) => a.passed) // зөвхөн passed=true оюутнуудыг шүүх
//   .map((a) => `${a.firstName.toUpperCase()} ${a.lastName.toUpperCase()}`); // нэрийг нэгтгэж том үсгээр

// console.log(passedStudents);

// Output: ['JOHN DOE', 'ALICE JONES']

// // хамгийн өндөр оноотой 3 дүнгээр нь массив үүсгэ.

// const students = [
//   { name: "A", score: 88 },
//   { name: "B", score: 95 },
//   { name: "C", score: 72 },
//   { name: "D", score: 99 },
//   { name: "E", score: 91 },
// ];

// const mostThree = students.filter((value) => value.score > 90);
// console.log(mostThree);

// // Output: ['D', 'B', 'E']

// // reduce

// // cart дахь бүх бараануудын үнийн дүнгийн нийлбэрийг ол
// const cart = [
//   { name: "Book", price: 10, quantity: 2 },
//   { name: "Pen", price: 2, quantity: 5 },
//   { name: "Notebook", price: 5, quantity: 3 },
// ];

// const niilber = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
// console.log(niilber);

// // Output: 10*2 + 2*5 + 5*3 = 20 + 10 + 15 = 45

// // Өгөгдсөн string төрлийн массив дотроос хамгийн урт үгийг ол.

// const words = ["hello", "world", "typescript", "js"];

// const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
// console.log(longest);

// // Output: 'typescript'

// // Доорх массивын бүх элементүүдийн үсгийн нийлбэрийг ол

// const words = ["hi", "hello", "hey"];

// const niilber = words.reduce((a, b) => a + b.length, 0);
// console.log(niilber);

// // Output: 10

// // Хамгийн үнэтэй бүтээгдэхүүнийг харуул

// const products = [
//   { name: "Laptop", price: 900 },
//   { name: "Phone", price: 700 },
//   { name: "Monitor", price: 300 },
// ];
// const mostExpensive = products.reduce((a, b) => (a.price > b.price ? a : b));
// console.log(mostExpensive);

// // Output: { name: 'Laptop', price: 900 }

// // бүх бүтээгдэхүүний нийлбэр үнийн дүнг ол

// const items = [
//   { name: "Chair", price: 80 },
//   { name: "Desk", price: 120 },
//   { name: "Lamp", price: 150 },
// ];

// const niilber = items.reduce((a, b) => a + b.price, 0);
// console.log(niilber);

// // Output total: 270

// map + filter + reduce;
// const leaveRequests = [
//   {
//     employeeId: 1,
//     type: "annual",
//     status: "approved",
//     daysRequested: 5,
//     date: "2025-01-15",
//   },
//   {
//     employeeId: 2,
//     type: "sick",
//     status: "pending",
//     daysRequested: 2,
//     date: "2025-02-10",
//   },
//   {
//     employeeId: 3,
//     type: "annual",
//     status: "approved",
//     daysRequested: 3,
//     date: "2025-03-05",
//   },
//   {
//     employeeId: 4,
//     type: "sick",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-04-01",
//   },
//   {
//     employeeId: 1,
//     type: "unpaid",
//     status: "approved",
//     daysRequested: 4,
//     date: "2025-05-10",
//   },
//   {
//     employeeId: 2,
//     type: "annual",
//     status: "rejected",
//     daysRequested: 2,
//     date: "2025-06-15",
//   },
//   {
//     employeeId: 5,
//     type: "sick",
//     status: "approved",
//     daysRequested: 2,
//     date: "2025-07-12",
//   },
//   {
//     employeeId: 6,
//     type: "annual",
//     status: "approved",
//     daysRequested: 6,
//     date: "2025-08-22",
//   },
//   {
//     employeeId: 3,
//     type: "sick",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-09-04",
//   },
//   {
//     employeeId: 4,
//     type: "unpaid",
//     status: "pending",
//     daysRequested: 2,
//     date: "2025-10-03",
//   },
//   {
//     employeeId: 5,
//     type: "annual",
//     status: "approved",
//     daysRequested: 3,
//     date: "2025-11-14",
//   },
//   {
//     employeeId: 2,
//     type: "sick",
//     status: "approved",
//     daysRequested: 2,
//     date: "2025-12-01",
//   },
//   {
//     employeeId: 6,
//     type: "sick",
//     status: "rejected",
//     daysRequested: 1,
//     date: "2025-01-20",
//   },
//   {
//     employeeId: 3,
//     type: "annual",
//     status: "approved",
//     daysRequested: 2,
//     date: "2025-02-25",
//   },
//   {
//     employeeId: 1,
//     type: "sick",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-03-12",
//   },

//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-01-05",
//   },
//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-02-14",
//   },
//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-03-18",
//   },
//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-04-09",
//   },
//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-05-23",
//   },
//   {
//     employeeId: 2,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-06-03",
//   },
//   {
//     employeeId: 2,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-07-16",
//   },
//   {
//     employeeId: 3,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-08-02",
//   },
//   {
//     employeeId: 4,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-09-19",
//   },
//   {
//     employeeId: 5,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-10-05",
//   },
//   {
//     employeeId: 6,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-11-09",
//   },
//   {
//     employeeId: 1,
//     type: "paid",
//     status: "approved",
//     daysRequested: 1,
//     date: "2025-12-13",
//   },
// ];
// const niilber = leaveRequests.filter((a) => a.status === "approved");
// const total = niilber
//   .map((a) => a.daysRequested)
//   .reduce((sum, days) => sum + days, 0);
// console.log(niilber);
// console.log(total);

// approved requested eer massive uusge.
// uusgesen massive aas totalDaysRequested iig ol

// bodlogo-1
//  1. duriin category ogohod tuhain category deerh productuudiig haruul.
// 2. productuudiin dundaj stock iig ol.
// 3. olson dundaj stockoos ih stocktoi bvteegdehuunuudiig haruul.
// 4. dundajaas ih stocktoi bvteegdehuuniin niit uniig garga (Tip: price* stock)
// const products = [
//   {
//     name: "Smartphone",
//     price: 599.99,
//     stock: 50,
//     category: "Electronics",
//     brand: "Samsung",
//   },
//   {
//     name: "Laptop",
//     price: 1099.99,
//     stock: 30,
//     category: "Electronics",
//     brand: "Apple",
//   },
//   {
//     name: "Headphones",
//     price: 129.99,
//     stock: 100,
//     category: "Electronics",
//     brand: "Sony",
//   },
//   {
//     name: "Running Shoes",
//     price: 79.99,
//     stock: 80,
//     category: "Sports",
//     brand: "Nike",
//   },
//   {
//     name: "Coffee Maker",
//     price: 49.99,
//     stock: 20,
//     category: "Home Appliances",
//     brand: "Keurig",
//   },
//   {
//     name: "Backpack",
//     price: 39.99,
//     stock: 60,
//     category: "Fashion",
//     brand: "Adidas",
//   },
//   {
//     name: "Watch",
//     price: 199.99,
//     stock: 40,
//     category: "Accessories",
//     brand: "Casio",
//   },
//   {
//     name: "Gaming Console",
//     price: 399.99,
//     stock: 25,
//     category: "Electronics",
//     brand: "Microsoft",
//   },
//   {
//     name: "Sunglasses",
//     price: 149.99,
//     stock: 70,
//     category: "Fashion",
//     brand: "Ray-Ban",
//   },
//   {
//     name: "Wireless Speaker",
//     price: 89.99,
//     stock: 45,
//     category: "Electronics",
//     brand: "JBL",
//   },
// ];
// const byCategory = products.filter((a) => a.category === "Electronics");
// const averageStock =
//   products.reduce((sum, p) => sum + p.stock, 0) / products.length;
// console.log(byCategory);
// console.log(averageStock);
// const higherThanAverage = products.filter((a) => a.stock > averageStock);
// const totalPrice = higherThanAverage
//   .map((p) => p.price * p.stock)
//   .reduce((sum, value) => sum + value, 0);
// console.log(higherThanAverage);
// console.log(Math.floor(totalPrice));
