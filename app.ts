export {}

console.log("hello world!");

// Types by Inference
// TS will generetes types for you.
let personName = "sinan";

// any
// use whenever you dont wanna see typechecking errors.
let obj: any = {x:0};
// none of these raise error.
obj.foo();
obj()
obj.bar = 100;

// Defining Types
// You can explictly define objects shape by interface
interface User {
    name: string;
    id: number;
}

interface SuperUser extends User {
    age: number;
}

const user:User = {
    name: "Hayes",
    id: 0,
};

// Type Aliases
// very similiar to interface but can be extended.
type Point = {
    x:number;
    y:number;
};

// Type Assertions
// specify more specific type where ts can't get information
const MyCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;
const MyCanvas2 = <HTMLCanvasElement>document.getElementById("main_canvas"); // samething

// optinal Properties
function printName(obj: {first: string, last?: string}){
    // modern way of checking undefined
    console.log(obj.last?.toUpperCase());
}
// Both OK
printName({first:"sinan", last:"ahmet"})
printName({first:"sinan"})
class UserAccount {
    name: string;
    id: number;

    constructor(name: string, id: number) {
        this.name = name;
        this.id = id;
    }
}

const user2:User = new UserAccount("Ahmet", 2);

// Annotate to parameters and return values
function deleteUser(user: User) {
  // ...
}
 
function getAdminUser(): User {
  //...
  return user;
}

// Composing Types
// Combining simple ones. Two ways. Unions and Generics

// Unions
// Could be one of many types.
let numOrstring: string | number;

// literaly types. Only can have this values.
type WindowStates = "open" | "closed" | "minimized";
type positiveNumbers = 1 | 2 | 3;

const deneme:WindowStates = "open";

function getLength(obj: string | string[]) {
    return obj.length;
}

function printId(id: number | string) {
    // both of types should have this method. number doesnt have it. So it gives an error.
    // console.log(id.toUpperCase())
}

function wrapInArray(obj: string | string []) {
    if (typeof obj === "string") {
        return [obj];
    }
    return obj;
}

// Generics
// Variables to arrays.
type StringArray = Array<string>;
type NumberArray = Array<number>;
type ObjectWithNameArray = Array<{name: string}>

interface Backpack<Type>{
    add: (obj: Type) => void;
    get: () => Type;
}

// This line is a shortcut to tell TypeScript there is a
// constant called `backpack`, and to not worry about where it came from.
declare const backpack: Backpack<string>;
 
// object is a string, because we declared it above as the variable part of Backpack.
const object = backpack.get();
 
// Since the backpack variable is a string, you can't pass a number to the add function.
// backpack.add(23);

// Structural Type
// Shape Matching
interface Point2{
    x: number;
    y: number;
}

function logPoint(p: Point) {
    console.log(`${p.x}, ${p.y}`)
}

// point never declared to be Point type.However, TypeScript compares the shape of point to the shape of Point in the type-check. 
// They have the same shape, so the code passes.
const point = { x:12, y:6}
logPoint(point)

// doesnt need to be exactly match. subset match
const point3 = {x:4, y:12, name:"sinan", age:23};
logPoint(point3)

// Literal Inference
declare function handleRequest(url: string, method: "GET" | "POST"): void;

const req = {url:"google.com", method:"GET"};
// handleRequest(req.url, req.method) this would throw error
handleRequest(req.url, req.method as "GET"); //
// or convert entire object to type literal
const req2 = { url: "https://example.com", method: "GET" } as const;
handleRequest(req2.url, req2.method);

// strict Null check
// check before using the value
function doSomethign(x: string | null) {
    if (x === null){
        // do nothing
    } else {
        console.log(x.toUpperCase());
    }
}

// Non-null Assertion Operator(!)
let x: number | null;
console.log(x!.toFixed()) // only use when you def know it isnt null.