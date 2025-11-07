// 2025-11-03 shine hicheeliin bodlogo
// While
// 1. Тооны цифрийн нийлбэрийг олох. (let n = 1234)

// let too = 1234;
// let nemegdeh = 0;

// while (too > 0) {
//   const last = too % 10;
//   nemegdeh += last;
//   too = Math.floor(too / 10);
// }

// console.log(nemegdeh);

// 2. Тоог урвуулан бичих (let num = 12345 -> 54321)

// let num = 12345;
// let gum = 0;

// while (num > 0) {
//   let last = num % 10;
//   gum = gum * 10 + last;
//   num = Math.floor(num / 10);
// }

// console.log(gum);

// 3. Цифрийн тоо ол (let a = 98765 -> 5)

// let num = 98765;
// let sum = 0;

// while (num > 0) {
//   num = Math.floor(num / 10);
//   sum++;
// }
// console.log(sum);

// 4. Зэрэг (power) бодох (let base = 3; let exp = 4

// let num = 3;
// let sum = 0;

// while (sum < 4) {
//   num = num * 3;

//   sum++;
// }
// console.log(num);
// 5. Палиндром тоо эсэхийг шалгах (let num = 1221)

// let num = "1221";
// let sum = num.length;
// let i = 0;
// let pali = true;
// while (i < sum) {
//   const first = num[i];
//   const last = num[sum - 1 - i];

//   if (first !== last) {
//     pali = false;
//     break;
//   }
//   i++;
// }
// console.log(pali);

// 6. Фибоначчийн дараалал  (let n1 = 0, n2 = 1, n = 7, i = 0;)

// let n1 = 0,
//   n2 = 1,
//   n = 7,
//   i = 0;
// while (i < n) {
//   let next = n1 + n2;
//   n1 = n2;
//   n2 = next;
//   i++;
//   console.log(n1);
// }
// 7. Факториал олох (let num1 = 5;)

// let num = 5;
// let num1 = 1;
// let num3 = 1;
// while (num3 <= num) {
//   //   console.log(num1);
//   num1 = num1 * num3;
//   num3++;
// }
// console.log(num1);
// Do while
// 1. 1–10 хооронд тоо авах (Math.random -> 1-100)
// let count;
// do {
//   count = Math.floor(Math.random() * 10) + 1;
// } while (count > 10);
// console.log(count);
// 2. Сөрөг input орох хүртэл нийлбэр гаргах (let sum3 = 0; let input = 5;)

// let sum = 0;
// let input = 5;

// while (input > 0) {
//   sum += input;
//   input--;
// }
// console.log(sum);

// 3. 3-ийн хүрд хэвлэх

// let count = 1;
// do {
//   console.log(`3 * ${count} = ${3 * count}`);
//   count++;
// } while (count <= 9);

// 4. Үгийн эгшиг тоолох (let word = "mongolia”,  let vowels = "aeiou") includes ашиглах, prompt ашиглах

// 5. Нууц үг шалгах (3 оролдлого) (let password = "your name“, let attempt; let tries = 0; const maxTries = 3;) prompt ашиглах
4;
// let password = "pass";
