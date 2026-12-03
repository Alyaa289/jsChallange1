//1
// var Name = window.prompt("What is your name?");
// var age = window.prompt("What is your age?");
// console.log(`Hello ${Name}! You are ${age} years old and you were born around 2006.`);

//2
// var amount = Number(window.prompt("Enter the amount of money in EGP:"));
// var EUR= Math.round((amount/54.35) * 100) / 100
// var USD= Math.round((amount/47.22) * 100) / 100;
// var GBP= Math.round((amount/61.95) * 100) / 100;
// console.log(`${amount} EGP = $${USD} USD, €${EUR} EUR, £${GBP} GBP`);

//3
// var num = Number(window.prompt("Enter a number:"));
// if (num%2==0){
//     console.log(`${num} is an even number`)
// }
// else{
//     console.log(`${num} is an odd number`)
// }

//4
// var hour = 14;
// if (hour>=0 && hour<12){
//     console.log("Good morning!");
// }
// else if (hour>=12 && hour<18){
//     console.log("Good afternoon!");
// }
// else if (hour>=18 && hour<24){
//     console.log("Good evening!");
// }

//5
// var score1 = Number(window.prompt("Enter the first score:"));
// var score2 = Number(window.prompt("Enter the second score:"));
// var score3 = Number(window.prompt("Enter the third score:"));

// var avg = (score1+score2+score3)/3;
// if(avg>=50){
//     console.log(`"Average: ${avg}, Status: Pass"`);
// }
// else{
//     console.log(`"Average: ${avg}, Status: Fail"`);
// }

//6
// var num1 = Number(window.prompt("Enter the first number:"));
// var num2 = Number(window.prompt("Enter the second number:"));
// var operator= window.prompt("Enter the operator (+, -, *, /):");
// var result =0;
// switch(operator){
// case "+":
//     result=num1+num2;
//     console.log(`${num1}+${num2}=${result}`)
//     break;

// case "-":
//     result=num1-num2;
//     console.log(`${num1}-${num2}=${result}`)
//     break;

// case "*":
//     result=num1*num2;
//     console.log(`${num1}*${num2}=${result}`)
//     break;
// case "/":
//     result=num1/num2;
//     console.log(`${num1}/${num2}=${result}`)
//     break;
// default:
//     console.log("unknown operator")
// }

//7
// var num = Number(window.prompt("Enter a number:"));
// for(var i=1;i<11;i++){
//     var result=num*i;
//     console.log(`${num} x ${i} = ${result}`)
// }

//8
// for(var i = 2;i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }
// // can't understand the example in the sheet
// EXAMPLES
// In: None → Console: 246810

//9
// var num = Number(window.prompt("Enter a number:"));
// var result = 1
// for(var i = 2;i<=num;i++){
//     result*=i;
// }
//  console.log(result)

//10
// var num = 1
// while(num*num<=50){
//     num++
// }
// console.log(num);

//11
// var num1 = Number(window.prompt("Enter the first number:"));//5
// var num2 = Number(window.prompt("Enter the second number:"));//10
// num1 = num1+num2//5+10=15
// num2= num1-num2//15-10=5
// num1=num1-num2
// console.log(`After Swaping num1=${num1} , num2=${num2}`);

//12
// var hasTicket = window.prompt("Do You have a ticket ?");
// var age = window.prompt("What is your age?");
// var access=true;
// if(hasTicket=="yes" || age>=18){
// console.log(`Access granted: ${access}`);
// }
// else{
//     access=false
//    console.log(`Access granted: ${access}`);
// }

//13
// var num1 = Number(window.prompt("Enter the first number:")); //1
// var num2 = Number(window.prompt("Enter the second number:")); //2
// var num3 = Number(window.prompt("Enter the third number:")); //3

// if (num1 > num2) {
//   if (num1 > num3) {
//     console.log(`Largest number is: ${num1}`);
//   }
//   else {
//     console.log(`Largest number is: ${num3}`);
//   }
// } else
// {
//  if (num2 > num3) {
//     console.log(`Largest number is: ${num2}`);
//   }
//   else {
//     console.log(`Largest number is: ${num3}`);
//   }
// }

//14
// var hours = Number(window.prompt("Enter the houres number:")); //1
// var rate = Number(window.prompt("Enter the rate:"));
// var overtime =0
// if (hours > 40){
//     overtime = hours-40
//     regSalary = rate*40
//     overtime=overtime*(rate*1.5)
//     var total = regSalary+overtime;
//     console.log(`Regular: $${regSalary} ,OverTime: $${overtime},Total: $${total}`);
// }
// else{
//     regSalary=hours*rate
//     console.log(`Regular: $${regSalary} ,OverTime: $${overtime},Total: $${regSalary}`);
// }

//15
// var weight = Number(window.prompt("Enter the weight in kg:"));
// var height = Number(window.prompt("Enter the height in m:"));
// var bmi = weight / (height * height);
// if (bmi < 18.5) {
//   console.log(`BMI: ${bmi} - Underweight`);
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   console.log(`BMI: ${bmi} - Normal weight`);
// } else if (bmi >= 25 && bmi < 29.9) {
//   console.log(`BMI: ${bmi} - Overweight`);
// } else if (bmi >= 30) {
//   console.log(`BMI: ${bmi} - Obese`);
// }

//16
// var amount = Number(window.prompt("Enter the amount of money :"));
// var tax = amount * 0.1;
// var total = amount + tax;
// var discount = 0;
// if (total > 100) {
//   discount = Math.floor(total * 0.05);
//   total = Math.round(amount - discount + tax);
// } else {
//   total = Math.round(amount + tax);
// }
// console.log(
//   `"Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${total}`,
// );

//17
// var operation = window.prompt("choose (1:Balance, 2:Withdraw, 3:Deposit)");
// balance = 500;
// var amount = 0;
// switch (operation) {
//   case "1":
//     console.log(`"Your balance is:${balance}`);
//     break;
//   case "2":
//     amount = Number(window.prompt("Enter the amount of money :"));
//     if (balance >= amount) {
//       balance -= amount;
//       console.log(`"Withdrew $${amount}. New balance: $${balance}`);
//     } else {
//       console.log("Insufficient balance");
//     }
//     break;
//   case "3":
//     amount = Number(window.prompt("Enter the amount of money :"));
//     balance += amount;
//     console.log(`"Deposited $${amount}. New balance: $${balance}`);
//     break;
//   default:
//     console.log("unknown operation");
// }

//18

// for (var i = 1; i < 100; i++) {
//   var x = "";
//   if (i % 3 == 0 && i % 5 == 0) {
//     x = "FizzBuzz";
//   } else if (i % 3 == 0) {
//     x = "Fizz";
//   } else if (i % 5 == 0) {
//     x = "Buzz";
//   } else {
//     x = i;
//   }
//   console.log(x);
// }

//19
let rows = Number(window.prompt("Enter the number of rows"));

for (let i = 1; i <= rows; i++) {
    let stars = "";

    for (let j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars);
}

//20
// let num = window.prompt("Enter a number:");
// let sum = 0;

// for(var i=0 ;i<num.length;i++){
//     sum+= +num[i]
// }
// console.log(`Sum of digits: ${sum}`)