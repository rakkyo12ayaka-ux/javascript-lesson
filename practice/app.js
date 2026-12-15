// let text = 'JavaScriptの練習';
// console.log(text);

// text = 'JavaScriptをマスターした';
// console.log(text);

// // 処理①
// let longText =
//   'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
// console.log(longText);
// console.log(longText);
// console.log(longText);

// // 処理②
// console.log(
//   'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
// );
// console.log(
//   'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
// );
// console.log(
//   'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
// );

// let numTen = 10;
// let strTen = '10'; // 追記
// console.log(numTen, strTen);

// let names = ['John', 'Bob', 'Michael', 'Emma'];

// console.log(names[0]);
// console.log('names[1] => ', names[1]);
// console.log('names[2] => ', names[2]);
// console.log('names[3] => ', names[3]);
// console.log('names.length => ', names.length);

// let one = '1';
// let two = 2;

// console.log('one →', typeof one, one); // one → string 1
// console.log('two →', typeof two, two); // one → number 2

// function getArea(radius) {
//   let circle = radius * radius * 3.14;
//   console.log('円の面積は' + circle + 'です');
// }

// console.log('円の面積は' + getArea(5) + 'です');
// console.log('この円の面積はなんと' + getArea(10) + 'でござんす');

// function getArea(radius) {
//   let circle = radius * radius * 3.14;
//   return circle;
// }

// console.log('円の面積は' + getArea(5) + 'です');
// console.log('この円の面積はなんと' + getArea(10) + 'でござんす');

// function doFunc(call) {
//   console.log('doFuncが呼び出されました');
//   call();
// }

// doFunc(function() {
//   console.log('コールバック関数が呼び出されました');
// });

// let John = {
//   name: 'John',  // key（キー）: value（バリュー）
//   age: 26,
//   bloodType: 'A',
//   favorite: 'card',
//   sing: function() {
//     console.log('LA~LA~LA~~~♪');
//   }
// };

// John.sing();

// let round = Math.round(2.86); // 四捨五入
// console.log('round => ', round);

// let ceil = Math.ceil(4.05);   // 切り上げ
// console.log('ceil => ', ceil);

// let floor = Math.floor(4.98); // 切り下げ
// console.log('floor => ', floor);

// let random = Math.random(); // 0~1までの乱数の生成
// console.log('random => ', random);

// let userAge = 0;  // 変数の定義を関数の外で行う
// myFunc();

// function myFunc() {
//   userAge = 27;  // ここは再代入するように変更
//   console.log(userAge); // => 27がConsoleに表示される
// }

// console.log(userAge); // => 27がConsoleに表示される

let val = 26;
console.log(val >= 20);
console.log(val === '26');
console.log(val == '26');
console.log('hello' === 'world');