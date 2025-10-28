function beliCallback(uang, harga, callback) {
  setTimeout(function () {
    const kembalian = uang - harga;
    console.log("saya punya uang", uang);
    if (kembalian > 0) {
      callback(kembalian);
    } else {
      console.log("uang saya habis");
    }
  }, 500);
}

beliCallback(50000, 25000, (kembalian) => {
  console.log("dapat hasil return kembalian", kembalian);
  beliCallback(kembalian, 5000, (kembalian2) => {
    console.log("dapat hasil kembalian ke2", kembalian2);
  });
});

// //soal
// function greeting(name, cb) {
//   console.log("Hello " + name);
//   cb();
// }
// function callback() {
//   console.log("This code is executed after the greeting.");
// }
// greeting("John", callback);
