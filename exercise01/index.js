// Thực hiện tạo mảng và sử dụng các phương thức thêm phần tử vào mảng các phần tử ngẫu nhiên
// làm sao cho mảng đủ 10 phần tử, sau đó hiển thị mảng ra màn hình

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
