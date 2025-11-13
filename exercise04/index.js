// Hãy thực hiện cho người dùng nhập vào dãy số bất kỳ.
//  Sử dụng split() để chuyển đổi kiểu dữ liệu từ string sang kiểu array.
//  Tiến hành duyệt các phần tử và tìm ra phần tử có giá trị lớn nhất trong mảng và
//  thực hiện in ra màn hình bằng alert()

let yourChoose = String(prompt("たくさん数を入力してください。"));

let arr = yourChoose.split("");

let maxNumber = Math.max(...arr);

console.log(maxNumber);
