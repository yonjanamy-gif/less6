function add() {
    var x=37;
    var y=42;
    var sum=x+y;
    document.getElementById("demo1").innerHTML="Addition= " + sum;
}
function sub() {
    var x=37;
    var y=42;
    var sub=x-y;
    document.getElementById("demo2").innerHTML="Subtraction= " + sub;
}
function mul() {
    var x=37;
    var y=42;
    var mul=x*y;
    document.getElementById("demo3").innerHTML="Multiplication= " + mul;
}
function div() {
    var x=37;
    var y=42;
    var div=x/y;
    document.getElementById("demo4").innerHTML="Division= " + div;
}
function mod() {
    var x=37;
    var y=42;
    var mod=x%y;
    document.getElementById("demo5").innerHTML="Modulus= " + mod;
}
function inc() {
    var x=37;
    x++;
    document.getElementById("demo6").innerHTML="Increment= " + x;
}
function dec() {
    var x=37;
    x--;
    document.getElementById("demo7").innerHTML="Decrement= " + x;
}
function random() {
    var x=Math.random();
    document.getElementById("demo8").innerHTML="Random Number= " + x;
}