// 1-masala
// function identity<T>(value: T): T {
//   return value;
// }

// console.log(identity(10));    
// console.log(identity("Hello")); 
// 2-masala
// function firstElement<T>(arr: T[]): T | undefined {
//   return arr[0];
// }

// console.log(firstElement([10, 20, 30])); 
// 3-masala
// function lastElement<T>(arr: T[]): T | undefined {
//   return arr[arr.length - 1];
// }

// console.log(lastElement([10, 20, 30])); 
// 4-masala
// interface KeyValue<K, V> {
//   key: K;
//   value: V;
// }

// const obj: KeyValue<string, number> = {
//   key: "age",
//   value: 21
// };

// console.log(obj);
// 5-masala
// function logLength<T extends { length: number }>(item: T): number {
//   return item.length;
// }

// console.log(logLength("salom"));     
// console.log(logLength([1, 2, 3]));    
// 6-masala
// function minNumber(arr: number[]): number {
//   return Math.min(...arr);
// }

// console.log(minNumber([5, 10, 2, 7]));
// 7-masala
// function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
//   return { ...obj1, ...obj2 };
// }

// const a = { ism: "Ali" };
// const b = { yosh: 20 };
// console.log(mergeObjects(a, b)); 
// 8-masala
// function sortArray<T extends number | string>(arr: T[]): T[] {
//   return arr.slice().sort();
// }

// console.log(sortArray([5, 3, 9]));    
// console.log(sortArray(["c", "a", "b"]));   
// 9-masala
// interface Crud<T> {
//   data: T[];
//   create(item: T): void;
//   read(): T[];
//   update(index: number, newItem: T): void;
//   delete(index: number): void;
// }

// const userStorage: Crud<string> = {
//   data: [],
//   create(item) {
//     this.data.push(item);
//   },
//   read() {
//     return this.data;
//   },
//   update(index, newItem) {
//     this.data[index] = newItem;
//   },
//   delete(index) {
//     this.data.splice(index, 1);
//   }
// };

// userStorage.create("Ali");
// userStorage.create("Vali");
// console.log(userStorage.read()); 
// userStorage.update(0, "Hasan");
// console.log(userStorage.read());
// userStorage.delete(1);
// console.log(userStorage.read()); 
// 10-masala
// class ArrayManager<T> {
//   private items: T[] = [];

//   add(item: T) {
//     this.items.push(item);
//   }

//   remove(item: T) {
//     this.items = this.items.filter(i => i !== item);
//   }

//   size(): number {
//     return this.items.length;
//   }
// }

// const manager = new ArrayManager<number>();
// manager.add(10);
// manager.add(20);
// manager.remove(10);
// console.log(manager.size()); 
// 11-masala
// function processValue<T extends number | string>(value: T): T {
//   return value;
// }

// console.log(processValue(10));     
// console.log(processValue("salom"));
// 12-masala
// function removeDuplicates<T>(arr: T[]): T[] {
//   return Array.from(new Set(arr));
// }

// console.log(removeDuplicates([1, 2, 2, 3, 3, 4])); 
// console.log(removeDuplicates(["a", "a", "b"])); 
