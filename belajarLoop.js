//For Looping
for (let index = 0; index <= 3; index++) {
  console.log(index);
}

const exmplString = "Aku";
for (let j = 0; j < exmplString.length; j++) {
  const char = exmplString[j];
  console.log(`index ke - ${j} adalah huruf ${char}`);
}

//While Lopping
let counter = 0;
while (counter < 3) {
  console.log(`literasi ke - ${counter}`);
  counter++;
}

//DoWhile Lopping
let i = 10;
do {
  console.log(`literasi do while ke - ${i}`);
  i++;
} while (i < 10);

//lopping break
for (let i = 1; i <= 5; i++) {
  if (i == 3) {
    break;
  }
  console.log(i);
}

//looping continue
for (let i = 1; i <= 5; i++) {
  if (i == 3) {
    continue;
  }
  console.log(i);
}

//Looping backward
for (let index = 3; index >= 0; index--) {
  console.log(index);
}

//nested looping
for (let i = 0; i < 3; i++) {
  const str = "aku";
  console.log(`===== Index ke i - ${i} =====`);
  for (let j = 0; j < str.length; j++) {
    console.log(`index j : ${j}  huruf ${str[j]}`);
  }
}
