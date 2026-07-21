import { linkedList } from "./linked-list.js";

function section(title) {
  console.log("\n--- " + title + " ---");
}

// ---------- EMPTY LIST ----------
section("Empty list");
const empty = new linkedList();
console.log("size:", empty.size());          // expect 0
console.log("tail:", empty.tail());           // expect undefined
console.log("at(0):", empty.at(0));           // expect undefined
console.log("contains('x'):", empty.contains("x")); // expect false
console.log("findIndex('x'):", empty.findIndex("x")); // expect -1
console.log("pop:", empty.pop());             // expect undefined
console.log("tostring:", JSON.stringify(empty.tostring())); // expect ""

// ---------- SINGLE NODE ----------
section("Single node");
const one = new linkedList();
one.append("solo");
console.log("size:", one.size());             // expect 1
console.log("tail:", one.tail());             // expect node with value 'solo'
console.log("at(0):", one.at(0));             // expect node 'solo'
console.log("contains('solo'):", one.contains("solo")); // expect true
console.log("findIndex('solo'):", one.findIndex("solo")); // expect 0
console.log("tostring:", one.tostring());

// ---------- BUILD A REAL LIST ----------
section("Build list: dog, cat, parrot, hamster, snake, turtle (then prepend bhadmus)");
const list = new linkedList();
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.prepend("bhadmus");
// Expected order: bhadmus(0) dog(1) cat(2) parrot(3) hamster(4) snake(5) turtle(6)
console.log("tostring:", list.tostring());
console.log("size:", list.size());            // expect 7

// ---------- at() ----------
section("at()");
console.log("at(0) should be bhadmus:", list.at(0).value);
console.log("at(6) should be turtle:", list.at(6).value);
console.log("at(3) should be parrot:", list.at(3).value);

// ---------- tail() ----------
section("tail()");
console.log("tail should be turtle:", list.tail().value);

// ---------- contains() ----------
section("contains()");
console.log("contains bhadmus (head):", list.contains("bhadmus")); // true
console.log("contains turtle (tail):", list.contains("turtle"));   // true
console.log("contains lion (missing):", list.contains("lion"));    // false

// ---------- findIndex() ----------
section("findIndex()");
console.log("findIndex bhadmus:", list.findIndex("bhadmus")); // 0
console.log("findIndex turtle:", list.findIndex("turtle"));   // 6
console.log("findIndex lion:", list.findIndex("lion"));       // -1

// ---------- insertAt() : front ----------
section("insertAt(0, 'front') - insert at head");
list.insertAt(0, "front");
console.log(list.tostring()); // front -> bhadmus -> dog -> ...
console.log("size:", list.size()); // 8

// ---------- insertAt() : middle ----------
section("insertAt(4, 'middle') - insert somewhere in the middle");
console.log(list.tostring());
console.log("node currently at index 4:", list.at(4).value);
list.insertAt(4, "middle");
console.log(list.tostring());
console.log("size:", list.size()); // 9

// ---------- insertAt() : end (index === size) ----------
section("insertAt(size, 'end') - insert at the very end");
const currentSize = list.size();
console.log("current size:", currentSize);
list.insertAt(currentSize, "end");
console.log(list.tostring());
console.log("size:", list.size());
console.log("tail should now be 'end':", list.tail().value);

// ---------- insertAt() : out of bounds ----------
section("insertAt(999, 'oops') - should throw RangeError");
try {
  list.insertAt(999, "oops");
  console.log("ERROR: did not throw, this is a bug");
} catch (e) {
  console.log("threw as expected:", e.constructor.name, "-", e.message);
}

// ---------- pop() repeatedly ----------
section("pop() until empty");
const popList = new linkedList();
popList.append("a");
popList.append("b");
popList.append("c");
console.log("before pop:", popList.tostring());
console.log("pop ->", popList.pop()); // a
console.log("pop ->", popList.pop()); // b
console.log("pop ->", popList.pop()); // c
console.log("pop on empty ->", popList.pop()); // undefined
console.log("after all pops:", popList.tostring()); // ""
console.log("size after all pops:", popList.size()); // 0

// ---------- prepend on empty ----------
section("prepend on an empty list");
const prependEmpty = new linkedList();
prependEmpty.prepend("only");
console.log(prependEmpty.tostring()); // only -> null
console.log("size:", prependEmpty.size()); // 1

// ---------- append after popping everything ----------
section("append after list was fully emptied by pop");
popList.append("fresh");
console.log(popList.tostring()); // fresh -> null
console.log("size:", popList.size()); // 1