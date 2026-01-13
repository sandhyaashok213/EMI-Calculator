function CalculateEMI(){
let p= prompt("Enter the Prinipal amount :");
let a= prompt("Enter the Annual interest rate :");
let N= prompt("Enter the Number of months in loan :");
let r=a/(12*100);
let Emi=(p*r*Math.pow(1+r,N))/(Math.pow(1+r,N)-1);
document.getElementById("result").innerText="Your EMI is : " + Emi.toFixed(2);
}
