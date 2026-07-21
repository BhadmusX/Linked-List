import { linkedList } from "./linked-list.js";
import util from "util";

const list = new linkedList();

 list.append("dog");
 list.append("cat");
 list.append("parrot");
 list.append("hamster");
 list.append("snake");
 list.append("turtle");
list.prepend("bhadmus");
list.append("yo");


// console.log(list);
 //console.log(util.inspect(list, { depth: null }));
// console.log(list.getHead())
 //console.log(list.size());
// console.log(list.tail());
//console.log(list.at(7));
// console.log(list.pop());
// console.log(list.pop());
// console.log(list.contains("snake"));
//console.log(list.findIndex("bhadmus"));
console.log(list.size());
console.log(list.at(8));
 console.log(list.insertAt(3, "hello"));
console.log(list.tostring());
console.log(list.removeAt(0));
console.log(list.tostring());
