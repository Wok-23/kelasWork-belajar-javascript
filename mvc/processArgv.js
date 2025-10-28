const process = require("process");
const input = process.argv; //process argv tipe datanya adalah string

function penjumlahan(angka1, angka2) {
  return angka1 + angka2;
}

const hasil = penjumlahan(+input[2], +input[3]); //tanda + untuk merubah menjadi tipe data number
console.log("hasil penjumlahan", hasil);
