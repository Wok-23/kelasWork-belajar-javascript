const doctor = ["mariska", "rahman"];
doctor[1] = "rahma";

//push : menambahkan array di paling belakang
doctor.push("putri");

//pop : mengahpus array terakhir
doctor.push("apus array akhir");
doctor.pop();

//shift : menghapus array awal
doctor.shift();

//unshift : menambahkan array di awal
doctor.unshift("mariska");

console.log(doctor);

const arrayA = ["a", "b", "c"];
const arrayB = ["d", "e", "f"];

//concat
const arrayAB = arrayA.concat(arrayB);
console.log(arrayAB);

//indexof
console.log(arrayA.indexOf("c")); // jika ada akan menampilakan nilai array
console.log(arrayA.indexOf("d")); // jika tidak ada akan menampilkan nilai -1

//includes
console.log(arrayB.includes("e")); //jika ada akan menampilkan nilai true
console.log(arrayB.includes("g")); // jika tidak ada akan menampilkan nilai false

//reverse
console.log(arrayAB.reverse()); // membalikan urutan nilai array

//slice
const arrayC = ["g", "h", "i", "j", "k"];
console.log(arrayC.slice(1));
console.log(arrayC.slice(1, 3));
console.log(arrayC); //walaupun sudah di slice valuenya tidak akan berubah

//splice
const arrayD = ["l", "m", "n", "o", "p"];
console.log(arrayD.splice(1, 3));
console.log(arrayD); //Ketika array di splice nilai aray awal akan berubah

//looping array
const hewan = ["babi", "monyet", "anjing"];
for (let i = 0; i < hewan.length; i++) {
  console.log(hewan[i]);
}

const array0 = [];

for (let j = 0; j < 3; j++) {
  array0.push(`insert ke-${j}`);
}
console.log(array0);

//filter array
const arrayExample = [1, 2, 3, 4, 5, 6];
console.log(arrayExample.filter((val) => val !== 2));
console.log(arrayExample.filter((nama) => nama % 2 === 0));

const arr = ["Hello", "world", "javascript", "filter"];
const filteredArr = arr.filter((item) => item.length > 5);
console.log(filteredArr);

//multidimensional array / array di dalam array
const arrayM = [[1, 2, 3, 4], [5, 6, 7, 8], [[9, 10]]];
console.log(arrayM[0][1]); //untuk mendapatkan angka 2
console.log(arrayM[1][2]); //untuk mendapatkan angka 7
console.log(arrayM[2][0][1]); //untuk mendapatkan nilai 10 dalam bentuk array

//spread operator
const arrValue1 = ["A", "B", "C"];
const arrValue2 = ["D", "E", "F"];
console.log(...arrValue1, ...arrValue2);
console.log(...arrValue1);
console.log(arrValue1);
