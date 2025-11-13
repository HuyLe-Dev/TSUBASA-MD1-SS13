// Hãy thực hiện cho người dùng nhập vào dãy số bất kỳ. Sử dụng split()
// để chuyển đổi kiểu dữ liệu từ string sang kiểu array. Tiến hành đảo ngược các phần tử trong mảng

let yourChoose = String(prompt("たくさん数を入力してください。"));

let arr = yourChoose.split("");

let arrReverse = arr.reverse();

alert(arrReverse);
console.log(arr);
