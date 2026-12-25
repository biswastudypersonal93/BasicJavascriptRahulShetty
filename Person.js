class Person
{
    constructor(firstName,lastName)
    {
        this.firstName=firstName;
        this.lastName=lastName;

    }
    get location()
    {
        return "Canada";
    }
     fullName() {
        return this.firstName+" "+this.lastName;
     }
}
let person=new Person("Tim","Joseph");
let person1 = new Person("Chris", "Edward");
console.log(person.fullName());
console.log(person1.fullName());
module.exports=Person;