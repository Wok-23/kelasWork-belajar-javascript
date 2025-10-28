//Object Literal
const student = {
  nama: "wok",
  age: 20,
  hobie: ["mancing", "futsal"],
};
console.log(student);
console.log(student.nama);
console.log(student.hobie[1]);

const students = [
  {
    nama: "wok",
    age: 20,
    hobie: ["mancing", "futsal"],
  },
  {
    nama: "satrio",
    age: 20,
    hobie: ["mancing", "futsal"],
  },
];
students[1].hobie[0] = "mancing bawal";
console.log(students[1].hobie[0]);

//nesting object
const vehicle = {
  id: 1,
  name: "BMW",
  //nesting objects
  detail: {
    color: "red",
    cc: 2500,
    //array in object
    spareParts: ["wheels", "spion"],
  },
};
//delete objek
delete vehicle.detail.cc;
console.log(vehicle);
//jika ingin memanggil spion
console.log(vehicle.detail.spareParts[1]);

//looping object
const data = {
  id: 1,
  tanggal: 23,
  bulan: "November",
  tahun: 2023,
};

for (const nama in data) {
  console.log("ini nama objek " + nama + " ini value objek " + data[nama]);
}

//soal
const obj = {
  items: [
    { name: "Product A", price: 10000, quantity: 2 },
    { name: "Product B", price: 5000, quantity: 3 },
    { name: "Product C", price: 7500, quantity: 1 },
  ],
  voucher: "JAKARTA25",
};

function calculateTotalPrice(obj) {
  let subtotal = obj.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  let discount = 0;
  if (obj.voucher === "JAKARTA25") {
    discount = subtotal * 0.25;
  }
  let total = subtotal - discount;
  return total;
}

console.log(calculateTotalPrice(obj));
