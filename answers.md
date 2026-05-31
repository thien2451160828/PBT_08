## PHẦN A — KIỂM TRA ĐỌC HIỂU

### Câu A1 (5đ) — Function Declaration vs Expression vs Arrow

1. Function Declaration (Khai báo hàm truyền thống):
function tinhThueBaoHiem_Decl(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue: thue, thuc_nhan: luong - thue };
};

**2. Function Expression (Biểu thức hàm): **
const tinhThueBaoHiem_Expr = function(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue, thuc_nhan: luong - thue };
};

3. Arrow Function (Hàm mũi tên):
const tinhThueBaoHiem_Arrow = (luong) => {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue, thuc_nhan: luong - thue };
};

Sự khác nhau về Hoisting:

Function Declaration: Được hoisting toàn bộ (cả tên hàm và phần thân hàm). Do đó, bạn có thể gọi hàm trước cả dòng code khai báo nó.

Function Expression & Arrow Function: Nếu khai báo bằng let hoặc const, biến lưu trữ hàm sẽ bị đưa vào Temporal Dead Zone (Vùng chết tạm thời). Bạn KHÔNG THỂ gọi hàm trước khi nó được khởi tạo, nếu cố tình gọi sẽ văng lỗi ReferenceError.

### Câu A2 (5đ) — Scope & Closure
Đoạn 1 (Closure):

console.log(c.increment()); 👉 1 * console.log(c.increment()); 👉 2 * console.log(c.increment()); 👉 3 * console.log(c.decrement()); 👉 2 * console.log(c.getCount());  👉 2 Đoạn 2 (Scope & setTimeout):

Output sau 200ms:

Plaintext
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
Giải thích sự khác biệt:

Từ khóa var: Có phạm vi Function Scope hoặc Global Scope, không bị giới hạn bởi khối {} của vòng lặp for. Vòng lặp chạy rất nhanh và kết thúc khiến i đạt giá trị 3. Khi các hàm callback của setTimeout được thực thi sau đó, tất cả chúng đều trỏ về cùng một biến i duy nhất trong bộ nhớ, lúc này đã là 3.

Từ khóa let: Có phạm vi Block Scope. Mỗi bước lặp của vòng lặp for, một phạm vi khối mới được tạo ra và biến j được "đóng gói" (closure) với giá trị riêng biệt của bước lặp đó (0, 1, 2). Do đó, các hàm setTimeout ghi nhớ và in ra đúng giá trị của j tại thời điểm nó được tạo.

### Câu A3 (5đ) — Array Methods
Dựa trên mảng const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]:

JavaScript
// 1. Lấy các số chẵn
const evens = nums.filter(x => x % 2 === 0);

// 2. Nhân mỗi số với 3
const multiplied = nums.map(x => x * 3);

// 3. Tính tổng tất cả
const sum = nums.reduce((acc, curr) => acc + curr, 0);

// 4. Tìm số đầu tiên > 7
const firstOver7 = nums.find(x => x > 7);

// 5. Kiểm tra CÓ số > 10 không
const hasOver10 = nums.some(x => x > 10);

// 6. Kiểm tra TẤT CẢ đều > 0
const allPositive = nums.every(x => x > 0);

// 7. Tạo mảng "Số X là [chẵn/lẻ]"
const oddEvenStrings = nums.map(x => `Số ${x} là ${x % 2 === 0 ? 'chẵn' : 'lẻ'}`);

// 8. Đảo ngược mảng (không mutate gốc)
const reversed = [...nums].reverse(); // Hoặc nums.toReversed()


### Câu A4 (5đ) — Object Destructuring & Spread
Đoạn 1: Destructuring

console.log(name, price, ram, color); 👉 "iPhone 16" 25990000 8 "Titan"

console.log(specs); 👉 Báo lỗi ReferenceError: specs is not defined. (Giải thích: Cú pháp specs: { ram, color } là để trích xuất trực tiếp các thuộc tính con bên trong specs, nó không khởi tạo biến specs nào cả).

Đoạn 2: Spread

console.log(updated.price); 👉 23990000 (Giá trị price ở phía sau đã ghi đè lên giá trị price copy từ mảng gốc).

console.log(updated.sale); 👉 true

console.log(product.price); 👉 25990000 (Mảng product gốc không bị thay đổi vì spread tạo ra một object hoàn toàn mới).

Đoạn 3: Spread gotcha

console.log(product.specs.ram); 👉 16

Tại sao lại là 16? Spread operator (...) chỉ thực hiện sao chép nông (Shallow Copy). Ở cấp độ đầu tiên (name, price), nó copy giá trị. Nhưng ở cấp độ sâu hơn (object specs), nó chỉ copy "địa chỉ bộ nhớ" (reference). Do đó copy.specs và product.specs trỏ chung về một chỗ. Thay đổi RAM ở bản copy sẽ làm thay đổi luôn RAM ở bản gốc.

## PHẦN C — SUY LUẬN

### Câu C1 (10đ) — Refactor Code

Đoạn code ban đầu sử dụng quá nhiều vòng lặp `for` lồng nhau và các biến `var` thừa thãi. Dưới đây là phiên bản đã được "refactor" (cấu trúc lại) chỉ với vài dòng code cực kỳ thanh lịch bằng cách kết hợp `filter`, `map`, `sort`, Arrow Functions và Object Destructuring:

```javascript
const processOrders = (orders) => orders
    // 1. Lọc các đơn hàng hoàn thành và có tổng > 100.000 (Dùng destructuring để lấy status và total)
    .filter(({ status, total }) => status === "completed" && total > 100000)
    // 2. Tạo mảng object mới chứa thông tin giảm giá
    .map(({ id, customer, total }) => ({
        id, 
        customer, 
        total, 
        discount: total * 0.1, 
        finalTotal: total * 0.9 
    }))
    // 3. Sắp xếp giảm dần theo finalTotal
    .sort((a, b) => b.finalTotal - a.finalTotal);

Câu C2 (10đ) — Thiết kế API

const miniArray = {
    // Tự viết hàm map: Trả về một mảng mới cùng độ dài, chứa kết quả sau khi chạy fn
    map(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            result.push(fn(arr[i], i, arr));
        }
        return result;
    },

    // Tự viết hàm filter: Trả về mảng mới chỉ chứa các phần tử thỏa mãn điều kiện của fn (fn trả về true)
    filter(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            if (fn(arr[i], i, arr)) {
                result.push(arr[i]);
            }
        }
        return result;
    },

    // Tự viết hàm reduce: Cộng dồn các phần tử về một giá trị duy nhất
    reduce(arr, fn, initialValue) {
        // Nếu có truyền initialValue, biến tích lũy (accumulator) khởi đầu bằng initialValue, duyệt từ index 0
        // Nếu không có, accumulator lấy phần tử đầu tiên của mảng, duyệt từ index 1
        let accumulator = initialValue !== undefined ? initialValue : arr[0];
        let startIndex = initialValue !== undefined ? 0 : 1;

        for (let i = startIndex; i < arr.length; i++) {
            accumulator = fn(accumulator, arr[i], i, arr);
        }
        return accumulator;
    }
};

// === CHẠY TEST ===
console.log(miniArray.map([1, 2, 3], x => x * 2));          // → [2, 4, 6]
console.log(miniArray.filter([1, 2, 3, 4], x => x > 2));    // → [3, 4]
console.log(miniArray.reduce([1, 2, 3, 4], (a, b) => a + b, 0)); // → 10