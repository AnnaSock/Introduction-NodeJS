import * as superheroes from "superheroes";

console.log(`Je suis un : ${superheroes.randomSuperhero()}`);

const s= new Set('100')
s.add("astou")
s.add("b")
s.add("astou")
s.add("x")
const bool=s.has("astou")
console.log(bool)
console.log(s)


const arr = Array.from({ length: 5 });
// console.log(arr); 
