            let marks=new Array(6);
            var marks1=new Array(20,40,35,12,37,45);
            let marks2=[20,40,35,12,37,45];
            console.log(marks2[0]);
            console.log(marks2[2]);
            marks2[3] = 14;
            console.log(marks2);
            console.log(marks2.length);
            marks2.push(65);
            console.log(marks2);
            marks2.pop();
            console.log(marks2);
            marks2.unshift(12);
            console.log(marks2);
            console.log(marks2.indexOf(20));
            console.log(marks2.includes(20));
            console.log(marks2.includes(120));
            let subMarks=marks2.slice(2,5);
            console.log(subMarks);
            for(let i=0;i<marks2.length;i++){
                console.log(marks2[i]);
            }  
            let sum=0;
            for(let i=0;i<marks2.length;i++){
                sum+=marks2[i];
            } 
            console.log(sum);   
            let total=marks2.reduce((sum,mark)=> sum+mark,0);
            console.log(total)
            let scores = [12, 13, 14, 16];
            let evenScores = [];

        for (let i = 0; i < scores.length; i++) {
            if (scores[i] % 2 == 0) {
                evenScores.push(scores[i]);
            }
        }

        console.log(evenScores);
        let evenScores1=scores.filter(score => score % 2 == 0);
        console.log(evenScores1);
        let mappeScores= evenScores1.map(score => score *3);
        console.log(mappeScores);
            let scores2 = [12, 13, 14, 16];
    let output2=scores2.filter(score => score % 2 == 0).map(score => score * 3).reduce((sum,score) => sum+ score, 0);
    console.log(output2);
    let fruits = ["banana", "mango", "apple"];
    fruits.sort();
    console.log(fruits);
    let scores3 = [12, 13, 19, 16, 14,3];
    scores3.sort();
    console.log(scores3);
    scores3.sort((a,b) => a -b);
    console.log(scores3.reverse());
    scores.sort((a, b) => b - a);
    console.log(scores);
    function add(a,b)
    {
        return a + b;
    }
    let sum1=add(2,3);
    console.log(sum1);
    let sumOfIntegers= function(c,d)
    {
        return c+d;
    };
    console.log(sumOfIntegers(2,3));
    let sum2= (c,d) => c+d;
    console.log(sum2(2,3));

function test() {
    var grade = "Morning";
}

//console.log(grade);
var grade = "Evening";
if(1==1)
{
    var grade = "Afternoon";
}
console.log(grade);
let grade1 = "Evening";

if (1 == 1) {
    let grade1 = "Afternoon";
}

console.log(grade1);
let day = "day to day";
console.log(day);
console.log(day.length);
let first = "hello";
let second = 'hello';
console.log(first);
console.log(second);
console.log(day.slice(0,4));
console.log(day[1]);
let splitDay=day.split(" ");
console.log(splitDay);
console.log(splitDay[1]);
let value=" day ";
console.log(value.trim());
let sentence = "day to day";
console.log(sentence.indexOf("to"));
let sentense="day to day";
let value1=sentence.indexOf("day");
let count=0;
while(value1 != -1)
{
    count++;
    value1=sentence.indexOf("day",value1+1); 
}
console.log(count);
