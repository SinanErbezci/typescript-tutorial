"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("hello world!");
// Types by Inference
// TS will generetes types for you.
var personName = "sinan";
// any
// use whenever you dont wanna see typechecking errors.
var obj = { x: 0 };
// none of these raise error.
obj.foo();
obj();
obj.bar = 100;
var user = {
    name: "Hayes",
    id: 0,
};
// Type Assertions
// specify more specific type where ts can't get information
var MyCanvas = document.getElementById("main_canvas");
var MyCanvas2 = document.getElementById("main_canvas"); // samething
// optinal Properties
function printName(obj) {
    var _a;
    // modern way of checking undefined
    console.log((_a = obj.last) === null || _a === void 0 ? void 0 : _a.toUpperCase());
}
// Both OK
printName({ first: "sinan", last: "ahmet" });
printName({ first: "sinan" });
var UserAccount = /** @class */ (function () {
    function UserAccount(name, id) {
        this.name = name;
        this.id = id;
    }
    return UserAccount;
}());
var user2 = new UserAccount("Ahmet", 2);
// Annotate to parameters and return values
function deleteUser(user) {
    // ...
}
function getAdminUser() {
    //...
    return user;
}
// Composing Types
// Combining simple ones. Two ways. Unions and Generics
// Unions
// Could be one of many types.
var numOrstring;
var deneme = "open";
function getLength(obj) {
    return obj.length;
}
function printId(id) {
    // both of types should have this method. number doesnt have it. So it gives an error.
    // console.log(id.toUpperCase())
}
function wrapInArray(obj) {
    if (typeof obj === "string") {
        return [obj];
    }
    return obj;
}
// object is a string, because we declared it above as the variable part of Backpack.
var object = backpack.get();
function logPoint(p) {
    console.log("".concat(p.x, ", ").concat(p.y));
}
// point never declared to be Point type.However, TypeScript compares the shape of point to the shape of Point in the type-check. 
// They have the same shape, so the code passes.
var point = { x: 12, y: 6 };
logPoint(point);
// doesnt need to be exactly match. subset match
var point3 = { x: 4, y: 12, name: "sinan", age: 23 };
logPoint(point3);
var req = { url: "google.com", method: "GET" };
// handleRequest(req.url, req.method) this would throw error
handleRequest(req.url, req.method); //
// or convert entire object to type literal
var req2 = { url: "https://example.com", method: "GET" };
handleRequest(req2.url, req2.method);
// strict Null check
// check before using the value
function doSomethign(x) {
    if (x === null) {
        // do nothing
    }
    else {
        console.log(x.toUpperCase());
    }
}
// Non-null Assertion Operator(!)
var x;
console.log(x.toFixed()); // only use when you def know it isnt null.
