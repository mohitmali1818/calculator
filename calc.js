let display = document.querySelector("#display");
let buttons = document.querySelectorAll("button");
let fn;
let sn;
let operator;

buttons.forEach(element => {
    element.addEventListener("click", function () {
       
         if (element.innerText == "c") {
            display.innerHTML = "0";
        }
        else if (element.innerText == "=") {
            calculate();

        }
        else {
             if (display.innerHTML == "0") {
            display.innerHTML = "";

        }
            display.innerHTML += element.innerText;
            if (element.innerText == "+") {
                operator = "+";
            }
            else if (element.innerText == "-") {
                operator = "-";
            }
            else if (element.innerText == "*") {
                operator = "*";
            } else if (element.innerText == "/") {
                operator = "/";
            }

        }





    })

});

function calculate() {
    let expres = display.innerHTML;
    let value = expres.split(operator);

    fn = Number(value[0]);
    sn = Number(value[1]);
    if (operator == "+") {
        let res = fn + sn;
        display.innerHTML = res;
    }
    else if (operator == "-") {
        let res = fn - sn;
        display.innerHTML = res;
    }
   else if (operator == "*") {
        let res = fn * sn;
        display.innerHTML = res;
    }
   else if (operator == "/") {
        let res = fn / sn;
        display.innerHTML = res;
    }



}