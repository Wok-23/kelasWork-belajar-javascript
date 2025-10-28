//Assignment Operator
let firstName;
firstName = "Agus";
console.log("ini hasil assignment =", firstName);

//Adding
const number1 = 9;
const number2 = 10;
const result = number1 + number2;
console.log("ini hasil adding =", number1 + number2);
console.log("ini hasil adding =", result);

//Multiplying
const resultMultiply = 145 * 17;
console.log("ini hasil multiplaying =", resultMultiply);

//index & lenght
const word = "AKU";
console.log("ini hasil lenght =", word.length);
console.log("ini hasil index =", word[1]);

//slice
let nama = "Aku Agus";
let nama1 = "Aku dan Agus";
console.log("ini hasil slice =", nama.slice(4));
console.log("ini hasil slice =", nama1.slice(4, 7));

//trim
const variable2 = " Aku Agus ";
console.log("ini hasil tanpa trim =", variable2);
console.log("ini hasil trim =", variable2.trim());
//Hasilnya spasi akan menghilang

//toUpperCase
const variable3 = "belajar";
console.log("ini hasil toUpperCase =", variable3.toUpperCase());
//Hasilnya akan menjadi BELAJAR

//toLowerCase
const variable4 = "BELAJAR";
console.log("ini hasil toLowerCase =", variable4.toLowerCase());
//Hasilnya akan menjadi belajar

//string concetnation & templateLiteral
const namaa = "bayu";
const namaa1 = "ayu";
const namaa2 = "tai";
console.log(
  "Menggabungkan variable dengan tanda tambah = ",
  namaa,
  " " + namaa1
);
const concat = namaa.concat(" ", namaa1, " ", namaa2);
console.log("Menggabungkan variable dengan concat = ", concat);
const litteral = `Kenapa ${namaa} dan ${namaa1} bau ${namaa2}`;
console.log("Menggabungkan variable dengan template litteral = ", litteral);

//math object
const math1 = 3.14;
const math2 = 3.82;
console.log("hasil mathround 1 = ", Math.round(math1));
console.log("hasil mathround 2 = ", Math.round(math2));
console.log("hasil mathcell 1 = ", Math.ceil(math1));
console.log("hasil mathcell 2 = ", Math.ceil(math2));
console.log("hasil mathfloor 1 = ", Math.floor(math1));
console.log("hasil mathfloor 2 = ", Math.floor(math2));
console.log(Math.random()); //range angka 0-1
//ngakalin mathRandom biar range lebih dari 1
const mathRandom = Math.random() * 10;
console.log(mathRandom);
const randomFloor = Math.floor(Math.random() * 10);
console.log(randomFloor);

//switch
const day = 3;
switch (day) {
  case 0:
    console.log("Minggu");
    break;
  case 1:
    console.log("Senin");
    break;
  case 2:
    console.log("Selasa");
    break;
  case 3:
    console.log("Rabu");
    break;
  case 4:
    console.log("Kamis");
    break;
  case 5:
    console.log("Jum'at");
    break;
  case 6:
    console.log("Sabtu");
    break;

  default:
    console.log("Hari tidak ada");
    break;
}
