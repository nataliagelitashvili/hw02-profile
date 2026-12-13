// Es faili gvacvdis informacias chems shesaxeb
const firstName = "Natalia";
const lastName = "Gelitashvili";
const city = "Abasha";
let age = 44;
let completedLectures = 2;
const isStudent = true;

// Vcvlit let cvladis mnishvnelobas (vumatebt 1 leqcias)
completedLectures = completedLectures + 1;

// Profilis baratis dabeჭdva template literal-it
const profileCard = `My name is ${firstName} ${lastName}. I am ${age} years old and I live in ${city}. Student: ${isStudent}. Completed lectures: ${completedLectures}.`;
console.log(profileCard);

// Sami cvladis tipis (typeof) dabeჭdva
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);