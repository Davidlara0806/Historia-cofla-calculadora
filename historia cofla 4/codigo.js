class Calculadora{
    constructor(){

    }
suma (num1,num2){
    return parseInt(num1) + parseInt(num2);
}
resta (num1,num2){
    return parseInt(num1) - parseInt(num2);
}
multiplicacion (num1,num2){
    return parseInt(num1) * parseInt(num2);
}
division (num1,num2){
    return parseInt(num1) / parseInt(num2);
}
potencia(num,exp){
    return num ** exp;
}
raizcuadrada(num){
    return Math.sqrt(num);
}
raizcubica(num){
    return Math.cbrt(num);
}
}
const calculadora = new Calculadora();  
alert("Bienvenido a la calculadora");
alert(" que operacion deseas realizar ?");
let operacion = prompt("1: suma, 2: resta, 3: multiplicacion, 4: division, 5: Potenciacion, 6: raiz cuadrada, 7: raiz cubica");
if (operacion == 1){
    let numero1 = prompt("ingrese el primer numero para sumar");
    let numero2 = prompt("ingrese el segundo numero para sumar");
    resultado = calculadora.suma(numero1,numero2);
    alert(`el resultado es: ${resultado}`);
}
else if (operacion == 2){
    let numero1 = prompt("ingrese el pruimer numero para restar");
    let numero2 = prompt("ingrese el segundo numero para restar");
    resultado = calculadora.resta(numero1,numero2);
    alert(`el resultado es: ${resultado}`);
}
else if (operacion == 3){
    let numero1 = prompt("ingrese el pruimer numero para multiplicar");
    let numero2 = prompt("ingrese el segundo numero para multiplicar");
    resultado = calculadora.multiplicacion(numero1,numero2);
    alert(`el resultado es: ${resultado}`);
}
else if (operacion == 4){
    let numero1 = prompt("ingrese el primer numero para dividir");
    let numero2 = prompt("ingrese el segundo numero para dividir");
    resultado = calculadora.division(numero1,numero2);
    alert(`el resultado es: ${resultado}`);
} 
else if (operacion == 5){
    let numero1 = prompt("numero a potenciar");
    let numero2 = prompt("exponente");
    resultado = calculadora.potencia(numero1,numero2);
    alert(`el resultado es: ${resultado}`);
} 
else if (operacion == 6){
    let numero1 = prompt("raiz cuadrada de:");
    resultado = calculadora.raizcuadrada(numero1);
    alert(`el resultado es: ${resultado}`);
} 
else if (operacion == 7){
    let numero1 = prompt("raiz cubica de:");
    resultado = calculadora.raizcubica(numero1);
    alert(`el resultado es: ${resultado}`);
} 

else {
    alert(" no se ha encontrado la operacion, intente de nuevo");
}