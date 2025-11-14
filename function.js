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

// bodlogo

//1. const text = "JavaScript"; svvliin characteriin indexiig ol.
// const LastIndex = (text) => {
//   const textlength = text.length - 1;
//   console.log(textlength);

//   const result = text.indexOf(textlength);
//   return result;
// };
// const hariu = LastIndex("JavaScript");
// console.log(hariu);
//2. const letter = "A"; ascii table deerh codiig ol.
// const text = (a) => {
//   const code = a.charCodeAt(0);
//   return code;
// };
// console.log(text("A"));

//3. const str = "JavaScript"; Script gedeg vgiig salgaj aw

// const text = (a) => {
//   const separate = a.slice(4, 10);
//   return separate;
// };
// console.log(text("JavaScript"));

//4. const sentence = "I like cats"; cats gdeg ugiig dogs oor solino uu.
// const text = (a) => {
//   const replace = a.replace("cats", "dogs");
//   return replace;
// };
// console.log(text("I like cats"));

//5. const msg = "wow wow wow"; wow gdeg ugiig haha bolgoj solino uu.
// const text = (a) => {
//   const replace = a.replaceAll("wow", "haha");
//   return replace;
// };
// console.log(text("wow wow wow"));

//6. const sentence = "apple,banana,orange"; , aar ni salgana uu.
// const sentence = (a) => {
//   const separate = a.split(",");
//   return separate;
// };
// console.log(sentence("apple,banana,orange"));

//7. const email = "sumiya@gmail.com"; email esehiig shalga.
// const email = (a) => {
//   const mail = a.includes("@");
//   return mail, "email mun";
// };
// console.log(email("sumiya@gmail.com"));

//8. const laugh = "haha"; 5 udaa dawtaj shine string uusge.
// const text = (a) => {
//   const repeat = a.repeat(5);
//   return repeat;
// };
// console.log(text("haha "));

//9. const msg = "apple ++++ banana  ++++apple"; msg ees  "apple banana apple" gsen string vvsge.
// const text = (a) => {
//   const newString = a.replaceAll("+", "");
//   return newString;
// };
// console.log(text("apple ++++ banana  ++++apple"));

//10. const text = "javascript"; ehnii usgiin UpperCase bolgo.
// const text = (a) => {
//   const captalized = a.charAt(0).toUpperCase() + a.slice(1);
//   return captalized;
// };
// console.log(text("javascript"));

// 1. "Javascript is fun" дотор "fun" үгийн байршлын index-г ол.
// const text = (a) => {
//   const index = a.indexOf("fun");
//   return index;
// };
// console.log(text("Javascript is fun"));

// 2. "a,b,c,d" → бүх , ийг  - тэмдэгтээр солино
// const letters = (a) => {
//   const replace = a.replaceAll(",", "$");
//   return replace;
// };
// console.log(letters("a,b,c,d"));
// 3. JavaScript хэдэн гийгүүлэгч хэдэн эгшиг байгааг тоол.
// const sentence = (a) => {
//   let count = 0;
//   let count2 = 0;
//   const include = "aeiouAEIOU";
//   for (let i = 0; i < a.length; i++) {
//     if (include.includes(a[i])) {
//       count++;
//     } else {
//       count2++;
//     }
//   }
//   return { count, count2 };
// };
// console.log(sentence("JavaScript"));

// 4. "1234567890" сүүлийн 4 оос бусад тоог нь * оор орлуул
// const numbers = (a) => {
//   const num = a.slice(-4);
//   const star = "*".repeat(a.length - 4);
//   const num1 = star + num;
//   return num1;
// };
// console.log(numbers("1234567890"));

// 5. Өгүүлбэр доторх хамгийн урт үгийг ол. Example "I love JavaScript programming" → "programming"
// const longExample = (a) => {
//   const long = a.split(" ");
//   let length = long[0];
//   if (long[1].length > length.length) {
//     length = long[1];
//   }
//   if (long[2].length > length.length) {
//     length = long[2];
//   }
//   if (long[3].length > length.length) {
//     length = long[3];
//   }
//   return { length1, length2, length3, length4, long, length };
//   return length;
// };
// console.log(longExample("I love JavaScript programming"));

// 1

// 1. Өөрийн дуртай 5 жимсний жагсаалт үүсгээд, хамгийн эхний болон хамгийн сүүлийн жимсийг хэвлэ.
// const fruits = ["banana", "orange", "watermelon", "strawberry", "mango"];

// const arr = fruits[0];
// const arr1 = fruits[fruits.length - 1];
// console.log(arr, arr1);

// 2. ['apple', 'banana'] массивын төгсгөлд 'mango' нэм.

// const fruits = ["apple", "banana"];
// fruits.push("mango");
// console.log(fruits);

// 3. [1, 2, 3, 4] массиваас сүүлийн элементийг pop() ашиглан устга.
// const numbers = [1, 2, 3, 4];
// const arr = numbers.pop();
// console.log(numbers);

// 4. [10, 20, 30] массивын эхэнд 5 нэм.
// const numbers = [10, 20, 30];
// const arr = numbers.unshift(5);
// console.log(numbers);

// 5. [100, 200, 300] массиваас эхний элементийг shift() ашиглан устга.
// const numbers = [100, 200, 300];
// const arr = numbers.shift(0);
// console.log(numbers);

// 6. [1, 2, 3] ба [4, 5, 6] массивуудыг нэгтгэж шинэ массив үүсгэ.
// const num1 = [1, 2, 3];
// const num2 = [4, 5, 6];

// const arr = num1.concat(num2);
// console.log(arr);

// 7. ['apple', 'banana', 'orange'] массив дотор 'banana' байгаа эсэхийг шалга.

// const fruits = ["apple", "banana", "orange"];

// const arr = fruits.includes("banana");

// console.log(arr);

// 8. ['cat', 'dog', 'bird'] массив дотор 'dog' хэддэх индекст байгааг ол.
// const names = ["cat", "dog", "bird"];

// const arr = names.indexOf("dog");
// console.log(arr);

// 9. ['I', 'love', 'JavaScript'] массивыг join() ашиглан нэг мөр болгон холбож хэвлэ.
// const arr = ["I", "love", "JavaScript"];
// const num = arr.join(" ");
// console.log(num);

// 10. [10, 20, 30, 40, 50] массиваас эхний 3 элементийг slice() ашиглан аваад шинэ массив үүсгэ.
// a

// 11. [1, 2, 3, 4] массиваас хоёр дахь элементийг splice() ашиглан устга.
// const numbers = [1, 2, 3, 4];
// const arr = numbers.splice(1, 1);
// console.log(numbers);

// 12. [1, 2, 3, 4] массивыг reverse() ашиглан урвуугаар эргүүл.
// const numbers = [1, 2, 3, 4];
// const arr = numbers.reverse();
// console.log(arr);

// 13. ['banana', 'apple', 'cherry'] массивыг sort() ашиглан үсгийн дарааллаар эрэмбэл.
// const words = ["banana", "apple", "cherry"];

// const arr = words.sort();
// console.log(arr);
// 14. Өгөгдсөн хувьсагч массив мөн эсэхийг Array.isArray() ашиглан шалга.
// const arr = [1, 5, 4];
// const arr1 = Array.isArray(arr);
// console.log(arr1);

// 15. ['red', 'blue', 'green'] массивын нийт уртыг хэвлэ.
// const colors = ["red", "blue", "green"];

// console.log(colors.length);

// 16. [10, 20, 30] массивын дундах элемент (20)-ийг 25 болгож солино уу.
// const numbers = [10, 20, 30];

// const arr = numbers.splice(1, 1, 25);

// console.log(numbers);

// 17. ['HTML', 'CSS'] ба ['JavaScript', 'React'] массивуудыг нэгтгээд нийт хэдэн элементтэй болохыг хэвлэ.
// const arr1 = ["HTML", "CSS"];
// const arr2 = ["JavaScript", "React"];

// const arr3 = arr1.concat(arr2);

// console.log(arr3.length);

// 18. [1, 2, 3, 4, 5] массиваас сүүлийн 2 элементийг splice() ашиглан устга.
// const numbers = [1, 2, 3, 4, 5];
// const arr = numbers.splice(3, 4);
// console.log(numbers);

// 19. [5, 10, 15, 20] массиваас гурав дахь элементийг splice() ашиглан хас.

// const numbers = [5, 10, 15, 20];

// const arr = numbers.splice(2, 1);
// console.log(numbers);

// 20. [100, 200, 300] массиваас 200 байгаа эсэхийг шалгаад, байвал “байна”, байхгүй бол “байхгүй” гэж хэвлэ.
// const numbers = [100, 200, 300];

// if (numbers.includes(200)) {
//   console.log("baina");
// } else {
//   console.log("baihgui");
// }

// 2

// 1. Хүний нэр, нас, хот гэсэн 3 properties объект үүсгэ.

// const person = [
//   {
//     "Хүний нэр": "baldan",
//     нас: 22,
//     хот: "Улаанбаатар",
//   },
// ];
// console.log(person);

// 2. Объект дотор байгаа name шинж чанарын утгыг хэвлэ.
// const person = [
//   {
//     name: "bold",
//     age: 22,
//   },
// ];
// console.log(person[0].name);

// // 3. person.age утгыг шинэчлээд 30 болго.

// const person = [
//   {
//     name: "bold",
//     age: 22,
//   },
// ];
// const newObject = (person[0].age = 30);
// console.log(person);
// const person = {
//   name: "Bold",
//   age: 22,
// };
// const newObject = (person.age = 30);
// console.log(person);

// 4. person объектод шинэ job шинж чанар нэмээд 'developer' гэж оноо.

// const person = {
//   name: "bold",
//   age: 22,
// };
// const num = Object.assign({ job: "developer" }, person);
// console.log(num);

// 5. delete ашиглан person объектын city propertyg устга.
// const information = {
//   name: "Bat",
//   age: 33,
//   city: "Ulaanbaatar",
// };
// delete information.city;
// console.log(information);

// 6. Хоёр объект (user1, user2)-ийг Object.assign() ашиглан нэгтгэ.

// const person1 = {
//   name: "asd",
//   age: 32,
// };
// const person2 = {
//   name: "dsa",
//   age: 23,
// };
// const arr = Object.assign({ person1, person2 });
// console.log(arr);

// 7. Object.keys() ашиглан объектын бүх түлхүүрүүдийг массив болгон ав.

// const person = {
//   name: "dsa",
//   age: 23,
// };
// console.log(Object.keys(person));

// 8. Object.values() ашиглан бүх утгуудыг массив болгон ав.

// const person = {
//   name: "dsa",
//   age: 23,
// };
// console.log(Object.values(person));

// 9. Object.entries() ашиглан түлхүүр-утгын хосуудыг массив болгон ав.

// const person = {
//   name: "dsa",
//   age: 23,
// };
// console.log(Object.entries(person));

// 11. Объект дотор тодорхой түлхүүр ("email") байгаа эсэхийг 'email' in user хэлбэрээр шалга.
// const person = {
//   name: "dsa",
//   age: 23,
//   email: "asdf@gmail.com",
// };
// if ("email" in person) {
//   console.log("email baina");
// } else {
//   console.log("email baihgui ");
// }
// 12. for...in давталт ашиглан объектын бүх түлхүүр болон утгуудыг хэвлэ.
// const person = {
//   name: "asdasd",
//   age: 444,
//   address: "mars",
// };
// for (let key in person) {
//   console.log(key + ": " + person[key]);
// }
// 13. Object.freeze() ашиглан объектын утгыг өөрчлөх боломжгүй болгож оролдоод турш.
// const person = {
//   name: "asdasd",
//   age: 444,
//   address: "mars",
// };
// console.log(person);

// const freezed = Object.freeze(person);
// freezed.name = "sdfgsfdgdf";
// console.log(freezed);

// 14. Хоёр объектын утгуудыг spread (...) ашиглан нэг шинэ объект үүсгэ.

// const person1 = {
//   name1: "asd",
//   age1: 32,
// };
// const person2 = {
//   name2: "dsa",
//   age2: 23,
// };
// const combined = { ...person1, ...person2 };
// console.log(combined);

// 15. Хоосон объект үүсгээд дараалан өөрийн хүссэн 3 properties g  нэм.

// const empty = {};

// const arr = Object.assign(
//   { name: "ararara", age: 43, address: "darkhan" },
//   empty
// );
// console.log(arr);

// const empty = {};

// empty.name = "asd";
// empty.age = 12;
// empty.address = "asdf";
// console.log(empty);

// 16. Нэг объектын тодорхой утгыг өөр объект руу хуулах (clone) үйлдэл хийгээрэй.
// const person1 = {
//   name1: "asd",
//   age1: 32,
// };
// const cloned = person1;

// console.log(cloned, person1);

// 17. Объектын бүх түлхүүрийг length-ээр тоол.
// const person1 = {
//   name1: "asd",
//   age1: 32,
// };
// console.log(Object.keys(person1).length);

// 18. Object.hasOwnProperty() ашиглан user объектод password байгаа эсэхийг шалга.
// const person1 = {
//   name1: "asd",
//   age1: 32,
//   password: "123",
// };
// console.log(person1.hasOwnProperty("password"));

// 19. JSON.stringify() ашиглан объектоо string болгон хөрвүүл.
// const person1 = {
//   name1: "asd",
//   age1: 32,
// };
// console.log(JSON.stringify(person1));

// 20. JSON.parse() ашиглан string-ийг буцааж объект болгож хөрвүүл
// const person1 = {
//   name1: "asd",
//   age1: 32,
// };

// const arr = JSON.stringify(person1);
// console.log(JSON.parse(arr));
