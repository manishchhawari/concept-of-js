// Destructuring in JavaScript

// Array And object 

//Array 

//1. collection of different data types 
//2. ordered and contigeous data types 
//3. indexing
//4. dyanmic in length and size
//5. mutable data type
//6. Non primitive data type



// 1. create
var arr =[1,1.5,'hello',true];
console.log(arr);


// Crud operations

// 2. Read
console.log(arr[2] [1]);

//3. Update
// add
// push() --> RHS/ending
// unshift() --> LHS/beginning

//4. Delete
// pop() --> RHS delete and return 
// shift() --> LHS/beginning




// objects

//1. non primitive datra type
//2. collection of key value pairs
//3. unordered data type
//4. dynamic in size and length
//5. mutable data type
//6. key is always unique and value can be duplicate


// Crud operations
// 1. create
let obj ={ 
    name : 'Manish',
    active : true,
    status : false
}

// 2. Read
console.log(obj);
   
// bracket notation
// dot notation

console.log(obj['name']);
console.log(obj.active);

// 3. Update
// add
obj["email"] = "manishchhawari@gmail.com";
obj.status = true;
console.log(obj);

// 4. Delete
delete obj["email"];
console.log(obj);

// in object the data type of key is always string



//1. destructuring in js
// Array destructuring
let arr1 = [1,2,3,4,5];

// old way
let a1 = arr1[0];
let b1 = arr1[1];
let c1 = arr1[2];
console.log(a1,b1,c1);

// new way
let [a2,b2,c2] = arr1;
console.log(a2,b2,c2);

// object destructuring
let obj1 = {
    name : 'Manish',
    age : 24,
    active : true
};

// old way
let name1 = obj1.name;
let age1 = obj1.age;
console.log(name1,age1);

// new way
let {name,age} = obj1;
console.log(name,age);


//2. type conversion

// converts str data type value ---> num data type value

let str1 = "123";

let numFromNumber = Number(str1);
console.log(numFromNumber, typeof numFromNumber);

let numFromUnary = +str1;
console.log(numFromUnary, typeof numFromUnary);

let numFromParse = parseInt(str1, 10);
console.log(numFromParse, typeof numFromParse);

let a= "a"
//console.log (+a); 
// --> NaN  not a number

// converts num data type value ---> str data type value

let num = 123;

let strFromString = String(num);
console.log(strFromString, typeof strFromString);

let strFromToFixed = num.toFixed();
console.log(strFromToFixed, typeof strFromToFixed);

//3. falsy values in js
// 1. false
// 2. 0
// 3. ""
// 4. null
// 5. undefined
// 6. NaN

if (10) {
    console.log(1);
} else {
    console.log(2);
}

if (" ") {
    console.log(1);
} else {
    console.log(2);
}

if (false   ) {
    console.log(1);
} else {
    console.log(2);
}


//and or operator donot return boolean value always
 //and operator always search  for falsy values and written it nd if it doesnot found any falsy value then it return to last value as a result
 // or operator always search for truthy value and return it as a result if it doesnot found any truthy value then it return to last value as a result

 //  console.log ("ram" && "shyam"); 
//  console.log ("ram" || "shyam");

// console.log ("hii" && ! "buy" || " shy" && null || ! undefined );


