// Tạo mảng có sẵn với các phần tử số. Cho người dùng nhập vào một số bất kỳ, sau đó tiến hành kiểm tra:
// Nếu số đó có trong mảng cho sẵn thì alert(“Bingo”)
// Nếu số đó không có trong mảng cho sẵn thì alert(“Chúc bạn may mắn lần sau”)

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let arr = [];
let count = 1;

while (count <= 10) {
  arr.push(getRandomInt(10));
  count++;
}
console.log(arr);

let yourChoose = Number(prompt("数を入力してください。"));
if (arr.includes(yourChoose)) {
  alert("Bingo!");
} else {
  alert("また今度ね！");
}
