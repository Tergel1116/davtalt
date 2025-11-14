// 1. false-г true болгох массив үүсгээрэй. booleans = [false, false, true, true]
// const booleans = [false, false, true, true];
// for (let i = 0; i < booleans.length; i++) {
//   if (booleans[i] === false) {
//     booleans[i] = true;
//   }
// }
// console.log(booleans);
// 2.Бүх оюутны насны нийлбэрийг ол. students = [{name: "Бат", age: 20}, {name: "Сара", age: 22}]

// const students = [
//   {
//     name: "Бат",
//     age: 20,
//   },
//   {
//     name: "Сара",
//     age: 22,
//   },
// ];
// let niilber = 0;
// for (let i = 0; i < students.length; i++) {
//   niilber = niilber + students[i].age;
// }
// console.log(niilber);

// 3.600-с их үнэтэй бүтээгдэхүүнийг хэвлэ. products = [{title: "Уут", price: 500}, {title: "Сав", price: 800}]
// const products = [
//   {
//     title: "Уут",
//     price: 500,
//   },
//   {
//     title: "Сав",
//     price: 800,
//   },
// ];
// for (let i = 0; i < products.length; i++) {
//   if (products[i].price > 600) {
//     console.log(products[i].price);
//   }
// }

// 4.Бүх ажилтны нэрийг хэвлэ. employees = [{name: "Амгалан", department: "IT"}, {name: "Номин", department: "HR"}]
// employees = [
//   {
//     name: "Амгалан",
//     department: "IT",
//   },
//   {
//     name: "Номин",
//     department: "HR",
//   },
// ];
// for (let i = 0; i < employees.length; i++) {
//   console.log(employees[i].name);
// }

// 5.Хамгийн их хуудастай номыг ол. books = [{title: "Монгол түүх", pages: 120}, {title: "Газар зүй", pages: 150}]
// books = [
//   { title: "Монгол түүх", pages: 120 },
//   { title: "Газар зүй", pages: 150 },
// ];
// let max = books[0];
// for (let i = 0; i < books.length; i++) {
//   if (max.pages < books[i].pages) {
//     max = books[i];
//   }
// }
// console.log(max);
// 6.90-с их оноотой оюутны нэрийг хэвлэ. students = [{name: "Бат", score: 85}, {name: "Сара", score: 92}]

// const students = [
//   { name: "Бат", score: 85 },
//   { name: "Сара", score: 92 },
// ];

// for (let i = 0; i < students.length; i++) {
//   if (students[i].score > 90) {
//     console.log(students[i].name);
//   }
// }

// 7.stock нь 0 биш бүтээгдэхүүнийг ол. products = [{title: "Уут", stock: 5}, {title: "Сав", stock: 0}]

// const products = [
//   { title: "Уут", stock: 5 },
//   { title: "Сав", stock: 0 },
// ];

// for (let i = 0; i < products.length; i++) {
//   if (products[i].stock !== 0) {
//     console.log(products[i]);
//   }
// }
// 8.Бүх цалингийн нийлбэр ол. employees = [{name: "Амгалан", salary: 1000}, {name: "Номин", salary: 1500}]

// const employees = [
//   { name: "Амгалан", salary: 1000 },
//   { name: "Номин", salary: 1500 },
// ];
// let niit = 0;
// for (let i = 0; i < employees.length; i++) {
//   niit += employees[i].salary;
// }
// console.log(niit);

// 9.2005 оноос хойш хэвлэгдсэн номыг ол. books = [{title: "Монгол түүх", year: 2000}, {title: "Газар зүй", year: 2010}]

// const books = [
//   { title: "Монгол түүх", year: 2005 },
//   { title: "Газар зүй", year: 2010 },
// ];
// for (let i = 0; i < books.length; i++) {
//   if (books[i].year > 2005) {
//     console.log(books[i]);
//   }
// }

// 10.Насны дундажийг ол. students = [{name: "Бат", age: 20}, {name: "Сара", age: 22}]

// const students = [
//   { name: "Бат", age: 20 },
//   { name: "Сара", age: 22 },
// ];
// let dundaj = 0;
// let dund = 0;
// for (let i = 0; i < students.length; i++) {
//   dundaj += students[i].age;
//   dund = dundaj / students.length;
// }
// console.log(dund);

// 11.Бүх үнэ 10%-иар нэмэгдүүлсэн шинэ array үүсгэ. products = [{title: "Уут", price: 500}, {title: "Сав", price: 800}
// const products = [
//   { title: "Уут", price: 500 },
//   { title: "Сав", price: 800 },
// ];

// for (let i = 0; i < products.length; i++) {
//   const procent = (products[i].price * 10) / 100;
//   const total = procent + products[i].price;

//   products[i].price = total;
// }

// console.log(products);

// 1.students = [{name: "Бат", math: 85, english: 90, science: 95}, {name: "Сара", math: 92, english: 88, science: 100}]
// Хамгийн өндөр үндсэн дүн (math + english + science) бүхий оюутны нэрийг ол.
// const students = [
//   { name: "Бат", math: 85, english: 90, science: 95 },
//   { name: "Сара", math: 92, english: 88, science: 100 },
// ];
// let max = students[0];
// let niit = students[0].math + students[0].english + students[0].science;
// for (let i = 0; i < students.length; i++) {
//   let total = students[i].math + students[i].english + students[i].science;
//   if (total > niit) {
//     niit = total;
//     max = students[i];
//   }
// }
// console.log(max.name);
// 90
// 93

// 2.employees = [{name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1}, {name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2}]
// Цалин + bonus - tax хамгийн их ажилтны нэрийг ол.
// const employees = [
//   { name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1 },
//   { name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2 },
// ];
// let max = employees[0];
// let niit = employees[0].salary + employees[0].bonus;
// let niit1 = niit % employees[0].taxRate;
// let niit2 = niit - niit1;
// for (let i = 0; i < employees.length; i++) {
//   let total = employees[i].salary + employees[i].bonus;
//   let total1 = total % employees[i].taxRate;
//   let total2 = total - total1;
//   if (total2 > niit2) {
//     niit2 = total2;
//     max = employees[i];
//   }
// }
// console.log(max.name);
// 3.products = [{title: "Уут", price: 500, sold: 10, discount: 0.1}, {title: "Сав", price: 800, sold: 5, discount: 0.2}]
// Борлуулалтын нийт орлого (price * sold * (1 - discount)) хамгийн их бүтээгдэхүүнийг ол.

// const products = [
//   { title: "Уут", price: 500, sold: 10, discount: 0.1 },
//   { title: "Сав", price: 800, sold: 5, discount: 0.2 },
// ];

// let max = products[0];
// let niit = products[0].price * products[0].sold;
// let niit1 = niit * products[0].discount;
// let niit2 = niit - niit1;
// for (let i = 0; i < products.length; i++) {
//   let total = products[i].price * products[i].sold;
//   let total1 = total * products[i].discount;
//   let total2 = total - total1;
//   if (total2 > niit2) {
//     niit2 = total2;
//     max = products[i];
//   }
// }
// console.log(max.title);
// 4500
// 3200

// 4.books = [{title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5}, {title: "Газар зүй", pages: 150, year: 2010, rating: 4.8}]
// Pages * rating хамгийн их утгатай номыг ол.

// const books = [
//   { title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5 },
//   { title: "Газар зүй", pages: 150, year: 2010, rating: 4.8 },
// ];
// let total = books[0].pages * books[0].rating;
// let max = books[0];
// for (let i = 0; i < books.length; i++) {
//   let total1 = books[i].pages * books[i].rating;
//   if (total1 > total) {
//     total = total1;
//     max = books[i];
//   }
// }
// console.log(max);
// 540
// 720

// 5.students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн их дүнтэй оюутны нэрийг ол.
// const students = [
//   { name: "Бат", math: 70, english: 80, science: 90 },
//   { name: "Сара", math: 60, english: 85, science: 95 },
//   { name: "Наран", math: 100, english: 90, science: 80 },
// ];
// let max = students[0];
// let total = students[0].math + students[0].english + students[0].science;
// let total1 = students[1].math + students[1].english + students[1].science;

// for (let i = 0; i < students.length; i++) {
//   let total2 = students[i].math + students[i].english + students[i].science;
//   if (total > total1) {
//     total1 = total;
//     max = students[0];
//   } else if (total1 > total2) {
//     total2 = total1;
//     max = students[1];
//   } else {
//     max = students[i];
//   }
// }
// console.log(max);
// 6.employees = [{name: "Амгалан", salary: 1000, active: true, department: "IT"}, {name: "Номин", salary: 1500, active: false, department: "HR"}, {name: "Баяр", salary: 1200, active: true, department: "IT"}]
// Active = true ажилтнуудын дундаж цалинг ол.
// const employees = [
//   { name: "Амгалан", salary: 1000, active: true, department: "IT" },
//   { name: "Номин", salary: 1500, active: false, department: "HR" },
//   { name: "Баяр", salary: 1200, active: true, department: "IT" },
// ];
// let sum = 0;
// let count = 0;
// for (let i = 0; i < employees.length; i++) {
//   if (employees[i].active === true) {
//     sum += employees[i].salary;
//     count++;
//   }
// }
// let average = sum / count;
// console.log(average);
// 7.products = [{title: "Уут", price: 500, sold: 10, category: "Plastic"}, {title: "Сав", price: 800, sold: 5, category: "Metal"}, {title: "Савх", price: 600, sold: 12, category: "Plastic"}]
// Category бүрийн нийт орлогыг ол.
// const products = [
//   { title: "Уут", price: 500, sold: 10, category: "Plastic" },
//   { title: "Сав", price: 800, sold: 5, category: "Metal" },
//   { title: "Савх", price: 600, sold: 12, category: "Plastic" },
// ];

// for (let i = 0; i < products.length; i++) {
//   let income = products[i].price * products[i].sold;
//   console.log(products[i].title + ": " + income);
// }

// 8.students = [{name: "Бат", math: 85, english: 90, science: 95}, {name: "Сара", math: 92, english: 88, science: 100}]
// Нийт дүн 270-с их оюутны нэрийг ол.
// const students = [
//   { name: "Бат", math: 85, english: 90, science: 95 },
//   { name: "Сара", math: 92, english: 88, science: 100 },
// ];
// let num = 270;
// let max = 0;

// for (let i = 0; i < students.length; i++) {
//   count = students[i].math + students[i].english + students[i].science;
//   if (count > num) {
//     console.log(students[i]);
//   }
// }
// 9.books = [{title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1}, {title: "Газар зүй", price: 1500, sold: 5, discount: 0.05}]
// Total revenue хамгийн их номыг ол.
// const books = [
//   { title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1 },
//   { title: "Газар зүй", price: 1500, sold: 5, discount: 0.05 },
// ];
// let max = 0;
// for (let i = 0; i < books.length; i++) {
//   let first = books[0].price * books[0].discount;
//   let first2 = books[0].price - first;
//   let last = first2 * books[0].sold;
//   let second = books[i].price * books[i].discount;
//   let second2 = books[i].price - second;
//   let last2 = second2 * books[i].sold;
//   if (last > last2) {
//     max = last;
//     console.log(max);
//   } else if (last2 > last) {
//     max = last2;
//     console.log(max);
//   }
// }

// const books = [
//   { title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1 },
//   { title: "Газар зүй", price: 1500, sold: 5, discount: 0.05 },
// ];

// let max = 0;

// for (let i = 0; i < books.length; i++) {
//   let first = books[i].price * books[i].discount;
//   let first2 = books[i].price - first;
//   let last = first2 * books[i].sold;

//   if (last > max) {
//     max = last;
//   }
// }

// console.log(max);

// 10.employees = [{name: "Амгалан", salary: 1000, bonus: 200, department: "IT"}, {name: "Номин", salary: 1500, bonus: 300, department: "HR"}, {name: "Баяр", salary: 1200, bonus: 100, department: "IT"}]
// Department = “IT” ажилтнуудын дундаж цалинг ол.
// const employees = [
//   { name: "Амгалан", salary: 1000, bonus: 200, department: "IT" },
//   { name: "Номин", salary: 1500, bonus: 300, department: "HR" },
//   { name: "Баяр", salary: 1200, bonus: 100, department: "IT" },
// ];
// let sum = 0;
// let count = 0;
// for (let i = 0; i < employees.length; i++) {
//   if (employees[i].department == "IT") {
//     sum += employees[i].salary;
//     count++;
//   }
// }
// let average = sum / count;
// console.log(average);
// 11.students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн бага дүнтэй оюутны нэрийг ол.
// const students = [
//   { name: "Бат", math: 70, english: 80, science: 90 },
//   { name: "Сара", math: 60, english: 85, science: 95 },
//   { name: "Наран", math: 100, english: 90, science: 80 },
// ];
// let max = students[0];
// let total = students[0].math + students[0].english + students[0].science;
// for (let i = 0; i < students.length; i++) {
//   let total2 = students[i].math + students[i].english + students[i].science;
//   if (total > total2) {
//     total2 = total;
//     max = students[i];
//   }
// }
// console.log(max);

// 12.products = [{title: "Уут", price: 500, sold: 10, discount: 0.1}, {title: "Сав", price: 800, sold: 5, discount: 0.2}, {title: "Савх", price: 600, sold: 12, discount: 0.15}]
// Total revenue хамгийн бага бүтээгдэхүүнийг ол.
// const products = [
//   { title: "Уут", price: 500, sold: 10, discount: 0.1 },
//   { title: "Сав", price: 800, sold: 5, discount: 0.2 },
//   { title: "Савх", price: 600, sold: 12, discount: 0.15 },
// ];

// let min = products[0]; // хамгийн бага орлоготой бүтээгдэхүүн
// let total = products[0].price * (1 - products[0].discount) * products[0].sold;

// for (let i = 1; i < products.length; i++) {
//   let total2 =
//     products[i].price * (1 - products[i].discount) * products[i].sold;

//   if (total2 < total) {
//     total = total2;
//     min = products[i];
//   }
// }

// console.log(min);

// 13.books = [{title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5}, {title: "Газар зүй", pages: 150, year: 2010, rating: 4.8}, {title: "Улс төр", pages: 200, year: 2005, rating: 4.2}]
// (2025 - year) * rating хамгийн их номыг ол.
// const books = [
//   { title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5 },
//   { title: "Газар зүй", pages: 150, year: 2010, rating: 4.8 },
//   { title: "Улс төр", pages: 200, year: 2005, rating: 4.2 },
// ];
// let max = books[0];
// let num = (2025 - books[0].year) * books[0].rating;
// for (let i = 0; i < books.length; i++) {
//   let num1 = (2025 - books[i].year) * books[i].rating;
//   if (num1 > num) {
//     num1 = max;
//     max = books[i];
//   }
// }
// console.log(max);
// 14.students = [{name: "Бат", age: 20, math: 70, english: 80}, {name: "Сара", age: 22, math: 60, english: 85}, {name: "Наран", age: 21, math: 90, english: 95}]
// Age 21-аас их оюутны дундаж дүнг ол.
// const students = [
//   { name: "Бат", age: 20, math: 70, english: 80 },
//   { name: "Сара", age: 22, math: 60, english: 85 },
//   { name: "Наран", age: 21, math: 90, english: 95 },
// ];

// let age = 21;

// for (let i = 0; i < students.length; i++) {
//   if (students[i].age >= age) {
//     let scores = [students[i].math, students[i].english];
//     let total = scores[0] + scores[1];
//     let average = total / scores.length;
//     console.log(students[i].name + ": " + average);
//   }
// }

// 15.employees = [{name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1}, {name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2}, {name: "Баяр", salary: 1200, bonus: 100, taxRate: 0.15}]
// Tax хассан нийт цалин хамгийн их ажилтны нэрийг ол.
// const employees = [
//   { name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1 },
//   { name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2 },
//   { name: "Баяр", salary: 1200, bonus: 100, taxRate: 0.15 },
// ];
// let first = employees[0].salary + employees[0].bonus;
// let first1 = first * 0.1;
// let first2 = first - first1;
// let max = employees[0];
// for (let i = 0; i < employees.length; i++) {
//   let second = employees[i].salary + employees[i].bonus;
//   let second1 = second * employees[i].taxRate;
//   let second2 = second - second1;

//   if (second2 > first2) {
//     first2 = second2;
//     max = employees[i];
//     // max = second2;
//   }
// }
// console.log(max);
// 16.products = [{title: "Уут", price: 500, sold: 10, category: "Plastic"}, {title: "Сав", price: 800, sold: 5, category: "Metal"}, {title: "Савх", price: 600, sold: 12, category: "Plastic"}]
// Category = “Plastic” орлогын нийлбэрийг ол.
// const products = [
//   { title: "Уут", price: 500, sold: 10, category: "Plastic" },
//   { title: "Сав", price: 800, sold: 5, category: "Metal" },
//   { title: "Савх", price: 600, sold: 12, category: "Plastic" },
// ];
// let third = 0;
// for (let i = 0; i < products.length; i++) {
//   if (products[i].category === "Plastic") {
//     let second = products[i].price * products[i].sold;
//     third += second;
//   }
// }
// console.log(third);

// 17.books = [{title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1}, {title: "Газар зүй", price: 1500, sold: 5, discount: 0.05}, {title: "Улс төр", price: 1000, sold: 20, discount: 0.2}]
// Total revenue 10000-с их номыг ол.
// const books = [
//   { title: "Монгол түүх", price: 1200, sold: 10, discount: 0.1 },
//   { title: "Газар зүй", price: 1500, sold: 5, discount: 0.05 },
//   { title: "Улс төр", price: 1000, sold: 20, discount: 0.2 },
// ];
// for (let i = 0; i < books.length; i++) {
//   let first = books[i].price * books[i].discount;
//   let first1 = books[i].price - first;
//   let first2 = first1 * books[i].sold;
//   if (first2 > 10000) {
//     console.log(first2);
//   }
// }
// 18.students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// 80-с дээш оноотой бүх subject-ийг массив болгож ав.
// const students = [
//   { name: "Бат", math: 70, english: 80, science: 90 },
//   { name: "Сара", math: 60, english: 85, science: 95 },
//   { name: "Наран", math: 100, english: 90, science: 80 },
// ];
// let first = [];
// for (let i = 0; i < students.length; i++) {
//   const student = students[i];
//   if (student.math > 80) first.push("math");
//   if (student.english > 80) first.push("english");
//   if (student.science > 80) first.push("science");
// }
// console.log(first);

// 19.employees = [{name: "Амгалан", salary: 1000, active: true, department: "IT"}, {name: "Номин", salary: 1500, active: false, department: "HR"}, {name: "Баяр", salary: 1200, active: true, department: "IT"}]
// Active = true ажилтнуудын нэрийг department-гээр групп үүсгээрэй.
// const employees = [
//   { name: "Амгалан", salary: 1000, active: true, department: "IT" },
//   { name: "Номин", salary: 1500, active: false, department: "HR" },
//   { name: "Баяр", salary: 1200, active: true, department: "IT" },
// ];
// let dep = ["active - true ajilchid"];
// for (let i = 0; i < employees.length; i++) {
//   if (employees[i].active === true) {
//     console.log(employees[i].name, dep);
//   }
// }
// 20.products = [{title: "Уут", price: 500, sold: 10, category: "Plastic"}, {title: "Сав", price: 800, sold: 5, category: "Metal"}, {title: "Савх", price: 600, sold: 12, category: "Plastic"}]
// Price / sold харьцаа хамгийн бага бүтээгдэхүүнийг ол.
// const products = [
//   { title: "Уут", price: 500, sold: 10, category: "Plastic" },
//   { title: "Сав", price: 800, sold: 5, category: "Metal" },
//   { title: "Савх", price: 600, sold: 12, category: "Plastic" },
// ];

// let min1 = products[0];
// let min2 = products[0].price / products[0].sold;

// for (let i = 0; i < products.length; i++) {
//   const ratio = products[i].price / products[i].sold;
//   if (ratio < min2) {
//     min2 = ratio;
//     min1 = products[i];
//   }
// }
// console.log(min1);

// 21.books = [{title: "Монгол түүх", pages: 120, rating: 4.5}, {title: "Газар зүй", pages: 150, rating: 4.8}, {title: "Улс төр", pages: 200, rating: 4.2}]
// Rating * pages дундаж хамгийн их номыг ол.
// const books = [
//   { title: "Монгол түүх", pages: 120, rating: 4.5 },
//   { title: "Газар зүй", pages: 150, rating: 4.8 },
//   { title: "Улс төр", pages: 200, rating: 4.2 },
// ];
// let max = books[0];
// let max2 = books[0].pages * books[0].rating;

// for (let i = 0; i < books.length; i++) {
//   const max3 = books[i].pages * books[i].rating;
//   if (max3 > max2) {
//     max2 = max3;
//     max = books[i];
//   }
// }
// console.log(max);

// 22.students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн их оноотой subject-тай оюутны нэрийг ол.

// 23.employees = [{name: "Амгалан", salary: 1000, bonus: 200, department: "IT"}, {name: "Номин", salary: 1500, bonus: 300, department: "HR"}, {name: "Баяр", salary: 1200, bonus: 100, department: "IT"}]
// Department бүрийн хамгийн их цалинг ол.

// 24.products = [{title: "Уут", price: 500, sold: 10}, {title: "Сав", price: 800, sold: 5}, {title: "Савх", price: 600, sold: 12}]
// Total revenue хамгийн бага болон хамгийн их бүтээгдэхүүнүүдийг ол.

// 25.books = [{title: "Монгол түүх", pages: 120, year: 2000, rating: 4.5}, {title: "Газар зүй", pages: 150, year: 2010, rating: 4.8}]
// Rating > 4.6 номын pages нийлбэрийг ол.

// 26.students = [{name: "Бат", math: 85, english: 90, science: 95}, {name: "Сара", math: 92, english: 88, science: 100}]
// 90-с дээш score бүхий оюутнуудын нэрийг массив хэлбэрээр ав.

// 27.employees = [{name: "Амгалан", salary: 1000, bonus: 200, taxRate: 0.1}, {name: "Номин", salary: 1500, bonus: 300, taxRate: 0.2}]
// Tax хассан дараах цалингаар эрэмбэлсэн массив үүсгэ.

// 28.products = [{title: "Уут", price: 500, sold: 10, discount: 0.1}, {title: "Сав", price: 800, sold: 5, discount: 0.2}]
// Борлуулалтын орлого хамгийн бага бүтээгдэхүүнээс эхлэн массив үүсгэ.

// 29.books = [{title: "Монгол түүх", pages: 120, rating: 4.5}, {title: "Газар зүй", pages: 150, rating: 4.8}]
// Pages / rating харьцаа хамгийн бага номыг ол.

// 30.students = [{name: "Бат", math: 70, english: 80, science: 90}, {name: "Сара", math: 60, english: 85, science: 95}, {name: "Наран", math: 100, english: 90, science: 80}]
// Хамгийн бага оноотой subject бүхий оюутны нэрийг ол.

// Bodlogo 2

// Объект ашиглан үндсэн үйлдлүүд (Basic Object Manipulation)
// 1.Сурагчийг төлөөлөх объект үүсгэж дараах шинж чанаруудыг өгөх: name, age, grade, subject. Объектыг console дээр хэвлэнэ үү.

// 2.Үүсгэсэн объект дээр email шинж чанарыг нэмнэ үү.

// 3.Сурагчийн нас 18-с доош бол "not allowed" гэж console дээр хэвлэнэ үү.

// Объект дээр давталт ба нөхцөл (Loops & Conditions with Objects)

// 1.Давталт ашиглан объектын зөвхөн key-г хэвлэнэ үү.

// 2.Давталт ашиглан объектын зөвхөн value-г хэвлэнэ үү.

// 3.Object.keys(obj).length ашиглан объект хоосон эсэхийг шалгаж, нөхцөлөөр console дээр хэвлэнэ үү.

// 4.Давталт ашиглан бүх тоон утгыг 10-р нэмнэ үү.

// 5.let items = { apple: 100, banana: 50, orange: 80 } объектын бүх үнэ нийлбэрийг олно уу.

// for, do-while ба нөхцөлтэй ашиглах (Using for, do-while, and Conditions)
// 1.Давталт ашиглан объектын бүх тоон утгыг 10-р нэмнэ үү.

// 2.Объект ашиглан хэрэглэгчийн нэвтрэх мэдээллийг төлөөлөх. if-else ашиглан оруулсан нэр ба нууц үг объектын мэдээлэлтэй таарч байгаа эсэхийг шалгана уу.
