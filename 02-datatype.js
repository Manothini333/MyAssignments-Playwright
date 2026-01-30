//Datatype:
/* Primitive and non primitive:

Primitive:
1. numbers --> in other language (int, float, double)
2. biginit --> If the number is above a certain limit, then it is taken as bigint datatype
3. boolean --> true/false
4. string --> "", '', `` (Backtick--> In keyboard, the key is above the tab button)
5. undefined
6. null */

//numbers:
var phoneNumber = 7897898792
console.log(phoneNumber) //7897898792
console.log(typeof phoneNumber)  //number

var rateOfInterest = 7.5
console.log(rateOfInterest) //7.5
console.log(typeof rateOfInterest) //number

//typeof operator helps to retrieve the datatype of the value that is stored in a variable (in our example phoneNumber )

/* var is the keyboard to convey JS that phoneNumber is a user defined variable used to store the value
*/

/* BigInt
-(2^53 -1) to (2^53 -1)

This range is:
-9007199254740991 to 9007199254740991

if yo go beyond this range - like using:
let num = 9007199254740992;
Javascript can't guarantee accuracy**, and you'll get the '~'ts(80008)' warning in Typescript because the value might be **rounded**
, **inaccurate**, or **unexpected**.
*/

var accountNum = 787878878888888887877777n
console.log(accountNum) ////787878878888888887877777n
console.log(typeof(accountNum)); //bigint

//boolean:
var accountNUmValid = true
console.log(accountNUmValid); //true
console.log(typeof(accountNUmValid)); //boolean
s
// String: "", '', `` (backtick)
var username = "demoSalesManager124@@"
console.log(username); //demoSalesManager124@@
console.log(typeof username); //string

// undefined:

var xyz //declaration -> memory space created and is empty
// var xyz = 123 //assignment
//Together we call it initialization (declaration and assignment)

console.log(xyz) //undefined --> grey color o/p
console.log(typeof xyz) //undefined --> dark color o/p

// null -->
var abc = null
//Here, the memory space is created and we are explicitly conveying to JS that abc is empty
//value is null but the reference is object

console.log(abc) //null
console.log(typeof abc) //object

//Ideally, 'typeof abc' should be 'null' but due to historical bug created during the development stage of JS,
// they pointed to reference of an 'object' & not able to correct it at that time, so, they maintained as it is.

var username = true
