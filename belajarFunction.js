//Function Basic
function function1(params) {
  console.log(`Ini function basic`);
  console.log(`ini function basice dengan params : `, params);
}
function1("ini params");

//function return
function function2(a, b) {
  return a + b;
}
const hasil = function2(1, 2);
console.log(hasil);
console.log(hasil + 1);

//function anonymous
const function3 = function () {
  console.log("ini anonymous function");
};
function3();

// function arrow
const function4 = () => {
  console.log("ini arrow function");
};
function4();

//function scoop
let count = 10; //dia tidak akan kebaca karena yang akan di prioritaskan yang ada di dalam scope function
function counter() {
  let count = 1;
  return (count += 2);
}
console.log(counter());
