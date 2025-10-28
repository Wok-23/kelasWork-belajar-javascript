const fs = require("fs");
const data = [
  {
    nama: "budi",
    age: 30,
  },
];
//Merubah data menjadi file json dengan synchronus
fs.writeFileSync("test.json", JSON.stringify(data, null, 2)); //null, 2 agar penulisan json rapih

//merubah data secara asychronus dengan callback
fs.writeFile("test.text", "Ini tulisan di text", (err) => {
  if (!err) {
    console.log("Data berhasil dibuat");
  }
});

//cara mengambil data difile json dan merubahnya menjadi array of objek
const dataRead = fs.readFileSync("test.json", "utf-8"); //mengambil dan membaca file json
const dataJson = JSON.parse(dataRead); //merubah json menjadi array of objek
console.log(dataJson);

//menambah data ke json yang sudah ada
dataJson.push({
  nama: "Sisil",
  age: 25,
});
fs.writeFileSync("test.json", JSON.stringify(dataJson, null, 2));
