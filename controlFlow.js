console.log('Control flow lesson')
console.log(5 <= 5)

// And && , Or || , equal === , not equal !==

let color = "yellow"
if (color == "green"){
    console.log('Go')
}
else if(color == "red"){
    console.log('Stop')
}
else if(color == "yellow"){
    console.log('Slow')
}
else {
    console.log('Error')
}

//  for loop (Starting point, stoping condition, incrementation)
// Break and continue is for loops only, break to stop.
for(let i=0; i<8; i++){
    console.log(i)
}
console.log("-------------------")
// Below code shows only odd numbers
for (let p=0; p<8; p++){
    if(p % 2 == 0){
        continue
    }        
    console.log(p)
}
console.log("-----------------")

// Exercise 4
for (let n = 0; n < 100; n++){
    if (n % 3 == 0 && n % 5 == 0){
        console.log("FizzBuzz")
    }
    else if (n % 3 == 0){
        console.log("Fizz")
    }
    else if (n % 5 == 0){
        console.log('Buzz')
    }
    else {
        console.log(n)
    }
}

// exercise 4 second try
console.log("-------------------------")
for (let w = 0; w < 100; w++){
    if(w % 3 ===0){
        console.log('Fizz')
        continue
    }
    else if (w % 5 === 0){
        console.log('Buzz')
        continue
    }
console.log(w)
}