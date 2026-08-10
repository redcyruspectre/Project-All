const outputBox = document.getElementById("output");
let result = 0;

let operands = [];
let currentOperand = "";

const processNumClick = (num)=>{

    currentOperand += num;

    outputBox.textContent = currentOperand;
}


document.getElementById("btn1").addEventListener("click", ()=>{
    processNumClick(1);
});
document.getElementById("btn2").addEventListener("click", ()=>{
   processNumClick(2);
});
document.getElementById("btn3").addEventListener("click", ()=>{
    processNumClick(3);
});
document.getElementById("btn4").addEventListener("click", ()=>{
    processNumClick(4);
});
document.getElementById("btn5").addEventListener("click", ()=>{
    processNumClick(5);
});
document.getElementById("btn6").addEventListener("click", ()=>{
    processNumClick(6);
});
document.getElementById("btn7").addEventListener("click", ()=>{
    processNumClick(7);
});
document.getElementById("btn8").addEventListener("click", ()=>{
    processNumClick(8);
});
document.getElementById("btn9").addEventListener("click", ()=>{
    processNumClick(9);
});
document.getElementById("btn0").addEventListener("click", ()=>{
    processNumClick(0);
});
document.getElementById("btnplus").addEventListener("click", ()=>{
    if(currentOperand !== ""){
        operands.push(parseFloat(currentOperand))
        currentOperand = "";
    }
    console.log(operands)
});
document.getElementById("btnminus").addEventListener("click", ()=>{
    if(currentOperand !== ""){
        operands.push(parseFloat(currentOperand))
        currentOperand = "";
    }
    console.log(operands)
});
document.getElementById("btnequal").addEventListener("click", ()=>{
    if(currentOperand !== ""){
        operands.push(parseFloat(currentOperand))
        currentOperand = "";
    
    }

    let sum = 0;
    for(let o of operands){
        sum += o;
        
    }

    
    outputBox.textContent = sum
    operands = []
});