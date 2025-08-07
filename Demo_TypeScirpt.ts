// Step 1: Enum Declaration
// Enum is a special "class" that represents a group of constants (unchangeable variables
enum Direction{
    Up,//0
    Down,//1
    Left,//2
    Right//3
}

// Step 2: Using Enum in a function

function move(direction: Direction) {// here 'direction' is of type Direction that holdes 2.
    console.log(`Moving: ${Direction[direction]}`);
}

move(Direction.Left)// output: Moving:Left


let randomValue:any;

randomValue = "Hello";
console.log(randomValue);// output: Hello

randomValue = 10;
randomValue={key:"value"};

// Tuple implementation
let user:[string,number];

user = ["John", 30]; // valid tuple
console.log(`Name:${user[0]}, Age:${user[1]}`); // output: Name:John, Age:30
user[0] = "Doe"; // valid // changing the first element
console.log(`Updated Name:${user[0]}, Age:${user[1]}`); // output: Updated Name:Doe, Age:30
user[1] = 31; // valid  
// user[2] = "Extra"; // Error: Tuple type '[string, number]' of length '2' has no element at index '2'.
// user[0] = 100; // Error: Type 'number' is not assignable to type 'string'.
// user[1] = "Thirty"; // Error: Type 'string' is not assignable to type 'number'.
// user = ["Jane", 25, "Extra"]; // Error: Type '[string, number, string]' is not assignable to type '[string, number]'.

