// const peremeter = (a, b, c) => {
//   return a + b + c;
// };
// const first = peremeter(1, 2, 3);
// const second = peremeter(3, 3, 3);
// const third = peremeter(4, 3, 7);
// console.log(first, second, third);

// 2.
// const numbers = (a, b, c, d, e) => {
//   return a + b + c + d + e;
// };
// const num = numbers(1, 3, 5, 7, parseInt(8.7));
// console.log(num);

// 3.
// const area = (a, b) => {
//   return a * b;
// };
// const peremeter = (a, b) => {
//   return (a + b) * 2;
// };
// const areaAndPeremeter = (a, b) => {
//   const getArea = area(a, b);
//   const getPeremeter = peremeter(a, b);
//   return { getArea, getPeremeter };
// };
// console.log(areaAndPeremeter(10, 5));

// 4.
// const seconds = (a, b) => {
//   return a / b;
// };
// console.log(seconds(98, 60));

// 5.
// const convertTime = (totalSeconds) => {
//   const hours = totalSeconds / 3600;
//   const minutes = Math.floor((totalSeconds % 3600) / 60);
//   const seconds = totalSeconds % 60;

//   return { hours, minutes, seconds };
// };

// console.log(convertTime(1297));

// 6.
// const seconds = (a, b) => {
//   const minute = a * 60;

//   return minute + b;
// };
// const final = seconds(875, 88);
// console.log(final);

// 7.
// const second = (a, b, c) => {
//   const hours = a * 3600;
//   const min = b * 60;
//   const seconds = hours + min;
//   return seconds + c;
// };
// const final = second(83, 84, 85);
// console.log(final);

// 1.
// const hours = (a) => {
//   const day = Math.floor(a / 24);
//   const hour = a % 24;
//   return { day, hour };
// };
// const final = hours(38);
// console.log(final);

// 2.
// const days = (a, b) => {
//   const day = a * 24;
//   const hour = day + b;
//   return { hour };
// };
// const final = days(4, 40);
// console.log(final);

// 3.
// const months = (a) => {
//   const year = Math.floor(a / 12);
//   const month = a - year * 12;
//   return { year, month };
// };

// console.log(months(106));

// 4.
// const year = (a) => {
//   const year = a * 12;
//   const months = year + 98;
//   return months;
// };
// console.log(year(90));
// 5.
// const findMin = (arr) => Math.min(...arr);

// console.log(findMin([9, 3, 2, 8]));

// 6.
// const numbers = (a, b, c, d) => {
//   let max = 1;

//   if (a < 5) {
//     max *= a;
//   }

//   if (b < 5) {
//     max *= b;
//   }

//   if (c < 5) {
//     max *= c;
//   }

//   if (d < 5) {
//     max *= d;
//   }
//   return max;
// };
// console.log(numbers(2, 9, 4, 3));

// 7.
// const numbers = (a, b, c, d) => {
//   let max = 1;
//   if (a > 5) {
//     max *= a;
//   }
//   if (b > 5) {
//     max *= b;
//   }
//   if (c > 5) {
//     max *= c;
//   }
//   if (d > 5) {
//     max *= d;
//   }
//   return max;
// };
// console.log(numbers(11, 9, 4, 3));

// Бодлого-2 Шинэ хичээлийн бодлого шүү

//1. 2 тоог оруулж ихийг нь хэвлэх
// const num = (a, b) => {
//   let num1 = 0;
//   if (a > b) {
//     num1 += a;
//   }
//   if (b > a) {
//     num1 += b;
//   }
//   return num1;
// };
// console.log(num(1, 5));

//2. Тоог тэгш/сондгой шалгах
// const num = (a) => {
//   if (a % 2 == 0) {
//     return "even";
//   } else {
//     return "odd";
//   }
// };
// console.log(num(2));
//3. 3 ширхэг тоон дундах хамгийн их/хамгийн бага
// const findMinMax = (a, b, c) => {
//   const min = Math.min(a, b, c);
//   const max = Math.max(a, b, c);
//   return { min, max };
// };

// console.log(findMinMax(9, 3, 7));

//4. Стрингийн уртыг хэвлэх
// const getLength = (str) => str.length;
// console.log(getLength("Hello"));

//5. Стринг эхний болон сүүлчийн тэмдгийг нийлүүлэх
// const number = (str) => {
//   const num = str[0] + str[str.length - 1];
//   return num;
// };
// console.log(number("mongol"));
//6. Стрингийг том үсэг болгож хувиргах
// const sum = (str) => {
//   const sum1 = str.toUpperCase();
//   return sum1;
// };
// console.log(sum("mashin"));
//7. Стринг дотор тодорхой тэмдэгт байгаа эсэхийг шалгах. Жишээ: "banana", "n" → true
// const sum = (asd) => {
//   const sum1 = asd.includes("b");
//   return sum1;
// };
// console.log(sum("banana"));

//8. Тоог 3-аар болон 5-аар хуваагддаг эсэхийг шалгах. 3-т хуваагдал Fizz, 5-т хуваагдал Buzz, хоюуланд нь хуваагддаг бол FizzBuzz гэх хэвлэ
// const numbers = (a) => {
//   if (a % 5 == 0 && a % 3 == 0) {
//     return "FizzBuzz";
//   }
//   if (a % 3 == 0) {
//     return "Fizz";
//   }
//   if (a % 5 == 0) {
//     return "Buzz";
//   }
// };
// console.log(numbers(15));

//9. Хоёр string-ийг нэгтгэх a = Hello b = World
// const sum = (a, b) => {
//   const sum1 = a + b;
//   return sum1;
// };
// console.log(sum("Hello", " World"));

// //10. 2 тооны дундаж
// const numbers = (a, b) => {
//   const num = (a + b) / numbers.length;
//   return num;
// };
// console.log(numbers(7, 21));

//11. Тоо эерэг эсвэл сөрөг эсэхийг шалгах - "эерэг", "сөрөг" эсвэл "тэг"
// const numbers = (a) => {
//   if (a > 0) {
//     return "eyreg";
//   }
//   if (a < 0) {
//     return "surug";
//   } else {
//     return "teg";
//   }
// };
// console.log(numbers(0));

//12. Тоог 10-аас их эсэхийг шалгах
// const number = (a) => {
//   if (a > 10) {
//     return "10-aas ih";
//   } else {
//     return "10 aas baga";
//   }
// };
// console.log(number(11));

// 13.Хоёр тоо тэнцүү эсэхийг шалгах - "тэнцүү" эсвэл "ялгаатай"
// const numbers = (a, b) => {
//   if (a == b) {
//     return "tentsuu";
//   } else {
//     return "yalgaatai";
//   }
// };
// console.log(numbers(5, 5));

//14. Тоог 100-аас их, 0-аас бага эсэхийг шалгах
// const numbers = (a) => {
//   if (a > 100) {
//     return "100 aas ih too baina";
//   } else if (a < 0) {
//     return "0 ees baga too baina";
//   } else {
//     return "0-100 hoorond too baina";
//   }
// };
// console.log(numbers(55));

//15. Тоог 10%, 20% эсвэл 30% өсгөх
// const numbers = (a) => {
//   let usguh = 10;
//   let nemegdsen10 = usguh * 1.1;
//   let nemegdsen20 = usguh * 1.2;
//   let nemegdsen30 = usguh * 1.2;
//   return { nemegdsen10, nemegdsen20, nemegdsen30 };
// };
// console.log(numbers(10));

//16. Тоог 100-аас хэтэрвэл 100 болгож хэвлэх
// const numbers = (a) => {
//   if (a > 100) {
//     return 100;
//   } else {
//     return a;
//   }
// };
// console.log(numbers(101));

//17. Хоёр тэмдэгт ижил эсэхийг шалгах === ашиглах
// const sum = (a, b) => {
//   if (a === b) {
//     return true;
//   } else {
//     return false;
//   }
// };
// console.log(sum("$", "$"));

//18. Хоёр оронтой тооны цифрүүдийг сольж урвуулах
// const numbers = (a) => {
//   const num = a % 10;
//   const num1 = Math.floor(a / 10);
//   const num2 = num * 10 + num1;
//   return num2;
// };
// console.log(numbers(41));

// 19.Тоо сөрөг бол эерэг болгож, эерэг бол хэвээр үлдээх
// const numbers = (a) => {
//   if (a < 0) {
//     return a * -1;
//   } else {
//     return a;
//   }
// };
// console.log(numbers(-5));

// 20.1970.01.01 -ээс яг одоог хүртэл хэдэн он, сар, өдөр, цаг, минут, секунд, дооль, милисекунд өнгөрсөнг ол
// const number = () => {
//   const now = new Date();
//   const start = new Date(1970, 0, 1);

//   const diff = now - start;
//   const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
//   const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
//   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//   const hours = Math.floor(diff / (1000 * 60 * 60));
//   const minutes = Math.floor(diff / (1000 * 60));
//   const seconds = Math.floor(diff / 1000);
//   const miliseconds = diff;
//   return { years, months, days, hours, minutes, seconds, miliseconds };
// };
// console.log(number());

// 21.Дугаарын хязгаарлалтаар машин чинь хэд хэд дэх өдөр явахгүйг хэвлэнэ
// const carnumber = (a) => {
//   const lastdigit = a % 10;

//   if (lastdigit === 1 || lastdigit === 6) {
//     return "davaa garig";
//   } else if (lastdigit === 2 || lastdigit === 7) {
//     return "myagmar garig";
//   } else if (lastdigit === 3 || lastdigit === 8) {
//     return "lhagva garig";
//   } else if (lastdigit === 4 || lastdigit === 9) {
//     return "purev garig";
//   } else if (lastdigit === 5 || lastdigit === 0) {
//     return "baasan garig";
//   }
// };
// console.log(carnumber(1116));
