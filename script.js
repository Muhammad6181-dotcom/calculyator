var a = +prompt("1-soni kiriting:");
var amal = prompt("Amalni tanlang: (+) (-) (/) (*)");
var b = +prompt("2-soni kiriting:");

var natija;

if (amal == "+") {
    natija = a + b
}else if (amal == "-") {
    natija = a - b 
}else if (amal == "/") {
    natija = a / b 
}else if (amal == "*") {
    natija = a * b 
}else{
    natija = "Amal noto'g'ri!"
}
alert(`Natija:${natija}`)

