//class & constructor OOP
class Smartphone {
  constructor(brand) {
    this.brand = brand;
    this.madeIn = "Indonesia"; //this merujuk pada class Smartphone
  }

  get getBrandName() {
    return this.brand;
  }

  set changeBrandPhone(brandPhone) {
    this.brand = brandPhone;
  }
}
//object
const budiSmartphone = new Smartphone("iphun");
const jojoSmartphone = new Smartphone("siomay");
console.log(budiSmartphone);
console.log(jojoSmartphone);

//memanggil get & set
console.log(budiSmartphone.getBrandName);
budiSmartphone.changeBrandPhone = "samsul";
console.log(budiSmartphone.getBrandName);

//Chaining Method dengan menggunakan return this di setiap properti
class Car {
  constructor(id) {
    this.id = id;
  }

  setMake(make) {
    this.make = make;
    return this;
  }

  setModel(model) {
    this.model = model;
    return this;
  }

  getCarInfo() {
    return {
      id: this.id,
      make: this.make,
      model: this.model,
    };
  }
}

console.log(new Car(101).setMake("honde").setModel("civic").getCarInfo());

//inheritance OOP (class childern bisa mamanggil parentnya)
class Smartphone1 {
  //class ini sebagai parent
  constructor(brand) {
    this.brand = brand;
    this.madeIn = "Indonesia"; //this merujuk pada class Smartphone
  }

  get getBrandName() {
    return this.brand;
  }

  set changeBrandPhone(brandPhone) {
    this.brand = brandPhone;
  }
}

class DualSimSmartphone extends Smartphone1 {
  //class ini sebagai childern dengan memanggil parent smartphone1 menggunakan extends
  constructor(brand, imei1, imei2) {
    super(brand); //memamnggil objek parent menggunakan super
    this.imei1 = imei1;
    this.imei2 = imei2;
  }

  get getImeiNumber() {
    return `${this.brand} - ${this.imei1} - ${this.imei2}`;
  }
}
//variable untuk childern
const myPhone = new DualSimSmartphone("iphun", "123", "456");
console.log(myPhone.getImeiNumber, myPhone.getBrandName);

//variable untuk parent
const hisPhone = new Smartphone1("samsung");
console.log(hisPhone.getBrandName, hisPhone.getImeiNumber); //hasil samsung undifined (Parent tidak bisa memanggil objek childern maka outputnya akan undifined)

//Static property & method
class Smartphone2 {
  //class ini sebagai parent
  constructor(brand) {
    this.brand = brand;
    this.madeIn = "Indonesia"; //this merujuk pada class Smartphone
  }

  get getBrandName() {
    return this.brand;
  }

  set changeBrandPhone(brandPhone) {
    this.brand = brandPhone;
  }
  static category = "Device & Gadget";
  static printWebsiteUrl() {
    console.log("Static Function printWebsiteUrl");
  }
}
//cara memanggil static di class dengan cara memanggil classnya dahulu
console.log(Smartphone2.category); //memanggil static property
Smartphone2.printWebsiteUrl(); //memanggil statice function

//Factory pada class
class Fulltime {
  constructor() {
    this.hourly = "$15";
  }
}

class Parttime {
  constructor() {
    this.hourly = "$15";
  }
}

class Factory {
  constructor(type) {
    if (type === "fulltime") {
      return new Fulltime();
    } else if (type === "parttime") {
      return new Parttime();
    }
  }
}
const fulltimeemploye = new Factory("fulltime");
console.log(fulltimeemploye);
