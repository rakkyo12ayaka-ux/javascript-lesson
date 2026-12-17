// Q1 変数
// 変数 nickname, age に自分の名前と年齢を代入し、文字列連結で以下のようにコンソールに出力してください。
let nickname = "伊藤ちゃん";
let age = 27;
let greet = "私のニックネームは" + nickname + "です。年齢は" + age + "歳です。";
console.log(greet);

// Q2 配列
// 変数 languages に JavaScript, PHP, Ruby, Python, Go の 5 つの値を持つ配列を代入し、その中から JavaScript, Python を取得し、
// テンプレートリテラルを用いて以下のようにコンソールに出力してください。
let languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];
let templateText = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`;
console.log(templateText);

// Q3 オブジェクト
// 下記の変数 user を使用し 26 をコンソールに出力してください。
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

// Q4 配列 × オブジェクト
// 下記の変数 playerList を使用し The Legend of Zelda をコンソールに出力してください。
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);

// Q5 四則演算
// Q4 で定義した変数 playerList を使用し、John, Bob, Michael の年齢の平均値を計算した結果をコンソールに出力してください。
console.log((playerList[0].age + playerList[1].age + playerList[2].age)/playerList.length);

// Q6 関数
// Hello とコンソールに出力する関数 sayHello を定義し、実行してください。
function sayHello(){
  console.log("Hello");
}

sayHello();

// 変数 sayWorld に World とコンソールに出力する無名関数を代入し、実行してください。
let sayWorld = function(){
  console.log("World");
}

sayWorld();

// Q7 メソッド
// Q3 で定義した変数 user に '2000-09-27'を値とする birthday プロパティを追加してください。
user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  birthday: '2000-09-27',
};

// Q3 で定義した変数 user に Hello！とコンソールに出力するメソッド sayHello を追加し、実行してください。
user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  birthday: '2000-09-27',
  greet: function sayHello(){
    console.log('Hello!')
  }
};

user.greet();

// Q8 引数
// 下記の空のオブジェクト calc を使用し、以下問題を解いてください。

// 2 つの引数 x, y の和をコンソールに出力する add メソッドを定義し、7 になるように実行して下さい。
let calc = {
  sum: function add(x, y){
    console.log(x + y)
  }
};

calc.sum(3, 4);

// 2 つの引数 x, y の差をコンソールに出力する subtract メソッドを定義し、10 になるように実行して下さい。
calc = {
  sub: function subtract(x, y){
    console.log(x - y)
  }
};

calc.sub(11, 1);

// 2 つの引数 x, y の積をコンソールに出力する multiply メソッドを定義し、49 になるように実行して下さい。
calc = {
  mul: function multiply(x, y){
    console.log(x * y)
  }
};

calc.mul(7, 7);

// 2 つの引数 x, y の商をコンソールに出力する divide メソッドを定義し、5 になるように実行して下さい。
calc = {
  div: function divide(x, y){
    console.log(x / y)
  }
};

calc.div(10, 2);

// Q9 返り値
// 2 つの引数 x, y を受け取り、x を y で割った剰余を返り値とする関数 remainder を定義し、
// 5 と 3 を引数に渡して実行した返り値を用いて文字列連結で以下のようにコンソールに出力してください。

// 5 を 3 で割った余りは 2 です。
function remainder(x, y){
  let modulo = x % y;
  return modulo;
}

console.log("5を3で割った余りは" + remainder(5, 3) + "です。");

// Q10 スコープ
// 下記の console.log(x); においてコンソールに 1 が出力されることはなく、x is not defined（変数 x が定義されていない）というエラーが出力されます。
// その理由を以下 2 つの単語を使用し app.js にコメントアウトで回答してください。

// スコープ
// 参照
// function foo() {
//   let x = 1;
// }
// console.log(x);

// スコープにより、関数内で定義した変数は関数内でしか参照できないため。