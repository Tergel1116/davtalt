// 1. greet(name, callback) — “Hello, [name]!” гэж хэвлээд дараа нь callback-ийг дууд.
// const greet = (name, callback) => {
//   console.log(`Hello, ${name}`);
//   callback();
// };

// const printHello = () => {
//   console.log("Hello");
// };
// greet("James", printHello);
// 2. add(a, b, callback) — 2 тоог нийлүүлээд үр дүнг callback-р буцаа.

// const secondFunction = (a, b, callback) => {
//   const templateString = `${a}, ${b}`;
//   callback(templateString);
// };
// const print = (text) => {
//   console.log(text);
// };
// secondFunction(1, 2, print);

// 3. calculateSquare(num, callback) — тооны квадратыг тооцоод callback-д дамжуул.
// const numbers = (a, callback) => {
//   const num = a * a;
//   callback(num);
// };
// const print = (number) => {
//   console.log(number);
// };
// numbers(3, print);

// 4. sayGoodbye(callback) — “Goodbye!” гэж хэвлээд дараа нь callback-г ажиллуул.
// const sayGoodBye = (callback) => {
//   console.log("Goodbye");
//   callback();
// };
// const template = () => {
//   console.log("Goodbye!");
// };
// sayGoodBye(template);
// 5. displaySum(a, b, callback) — нийлбэрийг тооцоод callback ашиглан хэвлэ.
// const displaySum = (a, b, callback) => {
//   const plus = a + b;
//   callback(plus);
// };
// const print = (number) => {
//   console.log(number);
// };
// displaySum(2, 4, print);
// 6. checkEven(num, callback) — тоо тэгш эсэхийг шалгаад үр дүнг callback-д өг.
// const checkEven = (num, callback) => {
//   const even = num % 2 == 0;

//   callback(even);
// };
// const secondFunction = (number) => {
//   if (number) {
//     console.log("Even");
//   } else {
//     console.log("Odd");
//   }
// };
// checkEven(2, secondFunction);
// checkEven(3, secondFunction);
// 7. showAlert(callback) — confirm("Continue?") true бол callback-г ажиллуул.

// const showAlert = (callback) => {
//   const result = confirm("Continue?");
//   if (result) {
//     callback();
//   }
// };

// const sayHello = () => {
//   console.log("You pressed OK!");
// };

// showAlert(sayHello);

// 8. repeatThreeTimes(callback) — callback-г 3 удаа ажиллуул.
// const teg = (text) => {
//   console.log(text);
// };
// const repeatThreeTimes = (callback) => {
//   for (let i = 0; i < 3; i++) {
//     const three = `${i}, developer`;
//     callback(three);
//   }
// };
// repeatThreeTimes(teg);

// 9. printArray(arr, callback) — массивын элемент бүрт callback-г ажиллуул.

// const printArray = (arr, callback) => {};

// 10. getLength(str, callback) — string-ийн уртыг callback-р буцаа.

// 11. toUpperCase(str, callback) — үгийг том үсэг болгон callback-д өг.

// 12. randomNumber(callback) — 1–10 хооронд санамсаргүй тоо гаргаад callback-д өг.

// 13. checkPositive(num, callback) — тоо эерэг эсэхийг шалгаад callback-д функцээр хэвлэ.

// 14. checkStringLength(str, callback) — урт нь 5-аас урт эсэхийг callback-д функцээр хэвлэ.

// 15. checkStartsWith(str, char, callback) — string тухайн үсгээр эхэлж байгаа эсэхийг callback-д функцээр хэвлэ.

// 16. checkLogin(username, password, callback) — зөв хэрэглэгчийг шалгаад callback-д функцээр true false хэвлэ.

// 17. isAdult(age, callback) — нас 18-аас дээш бол true-г callback-д өг.

// 18. checkNumberType(num, callback) — тоо сондгой эсвэл тэгш гэдгийг callback-д өг.

// 19. printEach(arr, callback) — массивын элемент бүрт callback-г ажиллуул.

// 20. repeatNTimes(n, callback) — callback-г n удаа ажиллуул.

// 21. countToFive(callback) — 1-ээс 5 хүртэл тоо хэвлээд дараа нь callback-г дуудаж “Done” гэж хэл.

// 22. sumArray(arr, callback) — нийлбэрийг тооцоод callback-д дамжуул.
