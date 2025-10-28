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
    const kembalian = await beliPromise(50000, 10000);
    console.log("hasil kembalian ", kembalian);
    const kembalian2 = await beliPromise(kembalian, 20000);
    console.log("hasil kembalian2 ", kembalian2);
    const kembalian3 = await beliPromise(kembalian2, 30000); //disini akan triger ke catch eror
  } catch (error) {
    throw error;
  }
}

panggilBeli();
