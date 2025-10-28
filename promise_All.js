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

async function panggilBeli() {
  try {
    const [kembalian, kembalian2, kembalian3] = await Promise.all([
      beliPromise(50000, 5000),
      beliPromise(50000, 10000),
      beliPromise(50000, 20000),
    ]);
    console.log(kembalian, kembalian2, kembalian3);
  } catch (error) {
    throw error;
  }
}

panggilBeli();
