const Person = require("./Person");

class Pet extends Person
{
    constructor(firstName,lastName)
    {
        super(firstName,lastName);

    }
    get location()
    {
        return "Blue Cross";
    }
}

const pet=new Pet("Kapil","Sharma");
console.log(pet.fullName());
console.log(pet.location);