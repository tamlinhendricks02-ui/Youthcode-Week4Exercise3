// Create a global variable called globalCount
var globalCount = 0;

function incrementGlobalCount() {
  globalCount++;
  console.log(globalCount);
}

incrementGlobalCount();

// Create a function that demonstrates local scope
function localScope() {
  const LocalVariable = "I am a local variable";
  console.log(LocalVariable);
}

localScope();

// Create a function that tries to modify both variables
function modifyVariables() {
  globalCount++;
  console.log(globalCount);

  const localCount = 0;
  console.log(localCount);
}
modifyVariables();
console.log(globalCount);
console.log(typeof LocalVariable);
console.log(typeof LocalVariable);

// Create a Student constructor function
function Student(name, grade, age) {
  this.name = name;
  this.grade = grade;
  this.age = age;
}

Student.prototype.introduce = function() {
  return `Hi, I'm ${this.name}, a ${this.grade} and I am ${this.age} years old.`;
};

const student1 = new Student("Millie", "5th grade", 10);
const student2 = new Student("Micah", "11th grade", 16);

console.log(student1.introduce());
console.log(student2.introduce());

// Create several student instances
const student3 = new Student("Michelle", "11th grade", 17);
const student4 = new Student("Angelo", "12th grade", 18);
const student5 = new Student("Heather", "9th grade", 14);
const student6 = new Student("Hailey", "12th grade", 18);

console.log(student3.introduce());
console.log(student4.introduce());
console.log(student5.introduce());
console.log(student6.introduce());

// Create an object literal with nested properties
const school = {
  name : "Spinewood High School",
  address : "4C Spinewood Drive, Spinewood, CA 90210",
  students : [
    student1, 
    student2,
    student3,
    student4,
    student5,
    student6
  ]
}
console.log(school.name);
console.log(school.address);
console.log(school.students[0].introduce());
console.log(school.students[1].introduce());
console.log(school.students[2].introduce());
console.log(school.students[3].introduce());
console.log(school.students[4].introduce());
console.log(school.students[5].introduce());
