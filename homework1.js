/////////////////////////////////////////////////////////////////////////////////
/*С фиксированным кол-вом аргументов*/
function sum(a){
 return function(b){
    return function(c){
        return a+b+c
    }
 }
}
console.log(sum(2)(3)(5))

/*С не фиксированным кол-вом аргументов */
function sum2(a){
    let totalSum = a 

    function next(n){
        totalSum += n
        return next
    }

    next.valueOf = () => {return totalSum}
    next.toString = () => {return totalSum}

    return next
}
/* Решение аналогично примеру из презентации!
Чтобы консоль выдала ответ нужно привести функцию к числу: console.log(+sum2(2)(3)(5)), console.log(Number(sum2(2)(3)(5)))
Или привести к строке: console.log(String(sum2(2)(3)(5))),  console.log(`${sum2(2)(3)(5)}`)
*/
console.log(+sum2(2)(3)(5))
////////////////////////////////////////////////////////////////////////////////

const str = 'one.two.three.four.five';

function stringToObj(str){
    const keys = str.split('.')
    const result = {}
    let current = result

    for(const key of keys){
        current[key] = {}
        current = current[key]
    }
    return result
}
//Преобразование для вывода глубоких вложений объекта, так как console.log имеет ограничение
console.log(JSON.stringify(stringToObj(str), null, 2))
