// taks 1 Even or Odd


const check=(num)=>{
    if (num%2!=0){
        return "Odd"
    }
    else{
        return "Even"
    }
}
console.log(check(4) )
console.log(check(7))
console.log(check(0))



// Task 2 Result Evaluator — Pass or Fail

function evaluateResult(mark){
     if (mark < 0 || mark > 100) {
        console.log("Invalid marks");
        return null;
    }
    if (mark>=50){
        return "PASS"
    }

    return "FAIL"
}

console.log(evaluateResult(75))
console.log(evaluateResult(40))
console.log(evaluateResult(120)) 



// Task 3

const findMax=(a,b,c)=>{
    let maxval=a;
    if(b>maxval){
        maxval=b;

    }
    if(c>maxval){
        maxval=c;
    }
    return maxval
}

console.log(findMax(10, 25, 15))
console.log(findMax(5, 3, 8))
console.log(findMax(9, 9, 2))


// Task 4 Sum from 1 to N

function sumToN(n){
    let count=0
    for (let i=1;i<=n;i++){
        count+=i
    }
    return count;
}

console.log(sumToN(5))
console.log(sumToN(10))



// Task 5 Multiplication Table Generator

function printTable(n){
    for (let i=1;i<=10;i++){
        console.log(n,'x',i,'=',n*i)
    }
}
printTable(3)


// Task 6 Digit Counter — Number Length Finder

function countDigits(n){
    n=Math.abs(n)
    if(n==0){
        return 1
    }
    let count=0;
    while (n>0){
        count+=1
        n=Math.floor(n/10)
    }
    return count
}

console.log(countDigits(1234))
console.log(countDigits(9))
console.log(countDigits(10000))


// Task 7 Number Reverser

function reverseNumber(n){
    let sign=n<0?-1:1;
    n=Math.abs(n)
    let rev=0
    while (n>0){
        let reminder=n%10
        rev=(rev*10)+reminder
        n=Math.floor(n/10)
    }
    return rev*sign
}
console.log(reverseNumber(1234))
console.log(reverseNumber(500))
console.log(reverseNumber(91))
console.log(reverseNumber(-123))

// Task 8 Factorial Engine

function factorial(n){
     if (!Number.isInteger(n) || n < 0) {
        return null;
    }
    let factorialNum=1
    for (let i=2;i<=n;i++){
        factorialNum=factorialNum*i
    }
    return factorialNum
}
console.log(factorial(5))
console.log(factorial(3))
console.log(factorial(1))


// Task 9 Prime Validator
function isPrime(n){
    if(n<2){
        return false
    }
    for(let i=2;i*i<=n;i++){
        if (n%i==0){
            return false
        }
    }
    return true
}
console.log(isPrime(1))
console.log(isPrime(11))
console.log(isPrime(22))


// Task 10  Pattern Builder — Star Triangle

function printPattern(n){
    for (let i=1;i<=n;i++){
        let row=""
        for (let j=1;j<=i;j++){
            row+="*"
        }
        console.log(row)
    }
}
printPattern(4)



