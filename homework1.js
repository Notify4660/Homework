
function sum(a){
 return function(b){
    return function(c){
        return a+b+c
    }
 }
}
console.log(sum(2)(3)(5))


////////////////////////////////////////////////////////////////////////////////

const str = 'one.two.three.four.five';

function stringToObj(str){
    const keys = str.split('.') //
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
