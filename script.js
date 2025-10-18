// reverse string //
const str = document.getElementById("message");
const btn1 = document.getElementById("button1");
const res = document.getElementsByClassName("res1")[0];

// // Palindrome // 
const number = document.getElementById("num");
const btn2 = document.getElementById("button2");
const reslt = document.getElementsByClassName("res2")[0]; 

// Bill //
const total = document.getElementById("total");
const tip = document.getElementById("tip");
const btn3 = document.getElementById("button3");
const rslt = document.getElementsByClassName("res3")[0];


btn1.addEventListener('click', reverseString);
btn2.addEventListener('click', isPalindrome);
btn3.addEventListener('click', calculateBill);

function reverseString() {
    let revString = str.value.split("").reverse().join("");
    res.textContent = revString;
}

function isPalindrome() {
    let num = parseInt(number.value);
    let original = num;    
    let reverse = 0;
    while (num > 0){
        let lastDig = num % 10;
        reverse = reverse * 10 + lastDig;
        num = Math.floor(num / 10);
    }
        if (original === reverse){
            reslt.textContent = "It is a palindrome! :)";
        }
        else {
            reslt.textContent = "It is not a palindrome! :(";
        }
    }

    function calculateBill() {
        let numTotal = parseInt(total.value);
        let numTip = parseInt(tip.value) / 100; 
        let trueTotal = numTotal * numTip + numTotal;

        rslt.textContent = trueTotal;
    }
