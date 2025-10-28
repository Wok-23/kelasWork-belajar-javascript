function beliPromise(uang, harga) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      const kembalian = uang - harga;
      console.log("saya punya uang", uang);
      if (kembalian > 0) {
        resolve(kembalian);
      } else {
        reject("Uang Habis");
      }
    }, 500);
  });
}

beliPromise(50000, 5000)
  .then((kembalian) => {
    console.log("hasil kembalian ", kembalian);
    return beliPromise(kembalian, 10000);
  })
  .then((kembalian2) => {
    console.log("hasil kembalian2 ", kembalian2);
    return beliPromise(kembalian2, 40000);
  })
  .catch((err) => {
    console.log(err);
  });
