console.log("Paz y Bien!")
let miNombre = "Flavia"
let miEdad = 14
console.log("Mi nombre es "+miNombre)
console.log("Tengo "+miEdad+" años")

let numeroA = 10
let numeroB = 5
console.log("El 1er número es "+numeroA)
console.log("El 2do número es "+numeroB)

let suma = numeroA + numeroB
let resta = numeroA - numeroB
let multiplicación = numeroA * numeroB
console.log("La suma es "+suma)
console.log("La resta es "+resta)
console.log("La multiplicación es "+multiplicación)

let división = numeroA / numeroB
console.log("La división es "+división)
let operación = (numeroA + 2) * numeroB
console.log("La operación es "+operación)

let edad = 14
console.log("Tienes "+edad+" años")
if (edad>=18){
    console.log("Eres mayor de edad")
}else{
    console.log("Eres menor de edad")
}

let contraseña = prompt("ingresa la contraseña")
console.log("La contraseña ingresada fue: "+contraseña)
if(contraseña=="pazybien"){
    console.log("Acceso correcto")
}else{
console.log("accseso denegado")
}