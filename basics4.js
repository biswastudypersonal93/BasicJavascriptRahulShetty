let person={
    firstName:"Tim",
    lastName:"Joseph",
    fullName:function()
    {
        return this.firstName+" "+this.lastName;
    }
};
console.log(person.lastName);
console.log(person["firstName"]);
console.log(person.fullName());
person.firstName = "Timothy";
console.log(person.firstName);
person.gendar="Male";
console.log(person);
delete person.gendar;
console.log(person);
console.log("gendar" in person);
console.log("firstName" in person);
for(let key in person)
{
    console.log(person[key]);
}