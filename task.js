// taks 1 Even or Odd


function check(num){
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
    if (mark>=50){
        return "PASS"
    }

    else{
        return "Fail"
    }
}

console.log(evaluateResult(75))
console.log(evaluateResult(40))
console.log(evaluateResult(120)) 



// Task 3

const findMax=(arr)=>{
    let maxval=arr[0]
    for (let i=0;i<arr.length;i++){
        if (arr[i]>maxval){
            maxval=arr[i]
        }
    }
    return maxval
}

console.log(findMax([10, 25, 15]))
console.log(findMax([5, 3, 8]))
console.log(findMax([9, 9, 2]))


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
    let rev=0
    while (n>0){
        reminder=n%10
        rev=(rev*10)+reminder
        n=Math.floor(n/10)
    }
    return rev
}
console.log(reverseNumber(1234))
console.log(reverseNumber(500))
console.log(reverseNumber(91))


// Task 8 Factorial Engine

function factorial(n){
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
    for(let i=2;i*i<=n;i++){
        if (n%i==0){
            return false
        }
    }
    return true
}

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



