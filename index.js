// let num ,num2;
// num = "35231";
// num = num.toString()
// num = num.split("")
// num = num.reverse()
// num = num.join("")
// num = num.split("")
// console.log(num)

function reverseNumber(num) {
    return Number(num.toString().split('').reverse().join(''));
}

let num = 35231;
console.log(reverseNumber(num));

//toString = Преобразование числа в строку
//split("") = деление строки на массив символов
//reverse() = переворачивает элемент массива
//.join("") = объединяет элементы массива в строку
//Number = Преобразование строки в число