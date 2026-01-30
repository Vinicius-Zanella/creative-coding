
## Object:

const car = {type:"Fiat", model:"500", color:"white"};

// So an object in JS can be like what a struct is in C ?

---

const person = {};
person.firstName = "John";

// So you can add properties at any point? A liked-list-construct?

---

const car = {type:"Fiat", model:"500", color:"white"};
const person = new Object({ firstName: "John", lastName: "Doe", age: 50,  eyeColor: "blue" });

// Do both create an object? Does the second one create a blueprint AND an object instance?

---

const person = {
  name: "John",
  lastName : "Joe",
  firstName : function() {
    return this.name;
  }
  fullName : function() {
  	return this.name + " " + this.lastName;
  }
};

// So constructs can have functions. Then how 




javascript bind
javascript this
