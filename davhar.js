// let array = [];
// for (let i = 0; i < 3; i++) {
//   let star = "*";
//   for (let j = 0; j < 2; j++) {
//     star += `${i + j}#`;
//   }
//   console.log(star);
// }
// Массив дахь бүх тоонуудыг хоёр хоёроор нь үржүүлж, шинэ массивт хадгал. Жишээ нь: [2,3,4] → [6,8,12]
// const number = [2, 3, 4];
// const array = [];

// for (let a = 0; a < number.length; a++) {
//   console.log(a, "a");
//   for (let b = a + 1; b < number.length; b++) {
//     console.log(b, "b");
//     array.push(number[a] * number[b]);
//     console.log(number[a], number[b]);
//   }
// }
// console.log(array);
// 2.Массив дахь давтагдсан тоонуудыг олж, тус бүрийн хэдэн удаа гарч ирсэн болохыг тооц. Жишээ: [1,2,2,3,3,3] → {2:2, 3:3}

// const arr = [1, 2, 2, 3, 3, 3];
// const duplicates = {};

// for (let i = 0; i < arr.length; i++) {
//   let count = 0;

//   if (duplicates[arr[i]]) {
//     continue;
//   }

//   for (let j = 0; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       count++;
//     }
//   }

//   if (count > 1) {
//     duplicates[arr[i]] = count;
//   }
// }

// console.log(duplicates);
// const numbers = [1, 2, 2, 3, 3, 3];
// const end = {};
// for (let i = 0; i < numbers.length; i++) {
//   let counter = 0;
//   for (let j = 1; j < numbers.length; j++) {
//     if (numbers[i] === numbers[j]) {
//       counter++;
//     }
//   }
//   if (counter > 0) {
//     end[numbers[i]] = counter;
//   }
// }
// console.log(end);
// 3.Хоёр массивын дунд адилхан элементүүдийг ол. Жишээ: [1,2,3,4] ба [3,4,5,6] → [3,4]
// const numbers = [1, 2, 3, 4];
// const numbers1 = [3, 4, 5, 6];
// const end = [];
// for (let i = 0; i < numbers.length; i++) {
//   for (let j = 0; j < numbers1.length; j++) {
//     if (numbers[i] === numbers1[j]) {
//       if (!end.includes(numbers[i])) {
//         end.push(numbers[i]);
//       }
//     }
//   }
// }
// console.log(end);

// 4.Өгөгдсөн тооноос хамаарч од(*)-оор гурвалжин хэвлэ. 4
// *
// **
// ***
// ****
const n = 4;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= i; j++) {}
}

// 5.Хоёр үг нь ижил үсгийн бүрдэлтэй (анаграмм) эсэхийг шалга. Жишээ: "listen" ба "silent" → true

// 6.Массив доторх хоёр элементийн нийлбэр нь өгөгдсөн target тоотой тэнцүү хосуудыг ол.

// 7.Mассивыг өсөхөөр эрэмбэл Жишээ: [5,2,8,1] → [1,2,5,8]

// 8.Массив дахь хоёр тооны ялгавар k-тай тэнцүү хосуудыг тоол. Жишээ: [1,5,3,4,2], k=2 → 3

// 9.1-ээс 10 хүртэлх үржвэрийн хүснэгт хэвлэ.

// 10.Өгөгдсөн string доторх давтагдсан үсгүүдийг ол. Жишээ: "programming" → ['r','g','m']

// 11.Set ашиглалгүйгээр массив доторх давхардсан элементүүдийг арилгах. Жишээ: [1,2,2,3,4,4,5] → [1,2,3,4,5]

// 12.Хоёр ангийн оюутнуудын дүнг харьцуулж, аль нь өндөр оноотойг илэрхийл. Жишээ: classA=[80,90,70], classB=[85,85,75] → [B,A,B]

// 13.Хоёр string-ийг double loop ашиглан substring эсэхийг шалга (includes ашиглахгүй). Жишээ: "hello world", "world" → true

// 14.Хоёр массивын бүх элементүүдийн нийлбэрийг 2D массив хэлбэрээр гарга. Жишээ: [1,2] ба [3,4] → [[4,5],[5,6]]

// 15.Хоёр string-ийн адилхан үсэг хэдэн ширхэг байгаа болохыг тооц. Жишээ: "apple", "peach" → 3 (p, e, a)
