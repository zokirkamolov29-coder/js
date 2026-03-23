var number = 23
var string = "Hello world"
console.log(number)
console.log(string)
    console.log(23 + string)
    console.log("Hello world" - 23)
var a
console.log(a)

var b =  false
var c = true

b = 3
console.log(b > 4 && b < 5)
console.log(c > 4 || c < 5)


let totalAmount = parseFloat(prompt("600"));

if (isNaN(totalAmount) || totalAmount < 0) {
    console.log("Введено некорректное числ");
} else {
    let discount = 0;

    if (totalAmount >= 100 && totalAmount < 500) {
        discount = 0.05;
    } else if (totalAmount >= 500 && totalAmount <= 1000) {
        discount = 0.10;
    } else if (totalAmount > 1000) {
        discount = 0.15;
    }

    let finalPrice = totalAmount - (totalAmount * discount);
    
    console.log("Сумма: " + totalAmount + "$");
    console.log("Скидка: " + (discount * 100) + "%");
    console.log("Итого: " + finalPrice.toFixed(2) + "$");
}
