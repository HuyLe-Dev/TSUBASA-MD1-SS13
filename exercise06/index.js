// Bài toán khai báo mảng số nguyên có sẵn các phần tử từ 10 đến 20 phần tử,
//  thực hiện nhập vào một số nguyên để kiểm tra (k),
//  thực hiện đếm số lần xuất hiện của k trong mảng. và hiển thị ra màn hình

function getRandomInt(max) {
  return Math.floor(Math.random() * max) + 1;
}

let arr = [];
let count = 0;
let countAppear = 0;

while (count < 10) {
  arr.push(getRandomInt(10));
  count++;
}

let yourChoose = Number(prompt("数を入力してください。"));

console.log("yourChoose0", yourChoose);

for (let index = 0; index < arr.length; index++) {
  if (arr[index] === yourChoose) {
    countAppear++;
  }
}

console.log("arr", arr);
console.log("countAppear", countAppear);
