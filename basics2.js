    const age =11;
    if (age >= 18) {
        console.log("You are an adult.");
    }
    else if (age >= 13 && age < 18) {
        console.log("You are a teenager.");
    }
    else {
        console.log("You are a child.");
    }

    let i=0;
    while(i<10){
        i++;
        console.log(i);
    }
    let j = 0;

    do {
        j++;
    } while (j > 10);

    console.log(j);
    for(let k=0;k<=10;k++){
        console.log(k);
    }   
    console.log(4%2);
    console.log(5%2);
    for(let k=1;k<=10;k++){
        if(k%2==0 || k%5==0){
            console.log(k);
        }
    }
    console.log("Break Statement");
    let n=0;
    for(let k=1;k<=100;k++){
        if(k%2==0 && k%5==0){
            console.log(k);
            n++;
            if(n==3){
                break;
            }
        }
    }