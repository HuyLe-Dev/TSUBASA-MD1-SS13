// Bài toán yêu cầu khai báo mảng số nguyên 10 đến 20 phần tử ngẫu nhiên, thực hiện:

// Tính tổng các số lẻ và hiển thị ra màn hình bằng alert()
// Tính tổng các số chẵn và hiển thị ra màn hình alert()

function getRandomInt(max) {
  return Math.floor(Math.random() * max) + 1;
}

let arr = [];
let count = 0;
let sumChan = 0;
let sumLe = 0;

while (count < 10) {
  arr.push(getRandomInt(10));
  if (arr[count] % 2 === 0) {
    sumChan += arr[count];
  } else {
    sumLe += arr[count];
  }
  count++;
}
console.log("sumChan", sumChan);
console.log("sumLe", sumLe);
console.log("arr", arr);
