// 1. pipe() — Nối chuỗi functions
// Trả về một hàm mới. Hàm này sẽ lấy đầu vào, truyền lần lượt qua các hàm trong mảng fns bằng reduce.
function pipe(...fns) {
    return (initialValue) => fns.reduce((acc, fn) => fn(acc), initialValue);
}

const process = pipe(
    x => x * 2,        // 5 * 2 = 10
    x => x + 10,       // 10 + 10 = 20
    x => x.toString(), // Chuyển số 20 thành chuỗi "20"
    x => "Kết quả: " + x // Ghép chuỗi
);
console.log("--- TEST PIPE ---");
console.log(process(5)); // → "Kết quả: 20"


// 2. memoize() — Cache kết quả
// Dùng Closure để lưu trữ một object `cache`. Nếu tham số đã từng truyền vào thì trả luôn kết quả cũ, khỏi tính lại.
function memoize(fn) {
    const cache = {};
    return function(...args) {
        // Biến arguments thành chuỗi để làm key cho object cache
        const key = JSON.stringify(args); 
        
        if (cache[key] !== undefined) {
            return cache[key]; // Lấy từ cache
        }
        
        const result = fn(...args); // Tính toán thực sự
        cache[key] = result; // Lưu vào cache cho lần sau
        return result;
    };
}

console.log("\n--- TEST MEMOIZE ---");
const expensiveCalc = memoize((n) => {
    console.log("Đang tính toán nặng nề...");
    let result = 0;
    for (let i = 0; i < n; i++) result += i;
    return result;
});
console.log(expensiveCalc(1000000)); // Lần 1: Sẽ in ra "Đang tính..."
console.log(expensiveCalc(1000000)); // Lần 2: Lấy ngay từ cache, không in "Đang tính..."


// 3. debounce() — Chờ user ngừng gõ mới thực hiện
// Cực kỳ hữu ích khi làm chức năng Search: User gõ xong mới gọi API, tránh gọi liên tục gây sập server.
function debounce(fn, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId); // Nếu gọi lại hàm này khi chưa hết delay, xóa lịch cũ đi
        timeoutId = setTimeout(() => {
            fn(...args); // Đặt lịch mới
        }, delay);
    };
}

console.log("\n--- TEST DEBOUNCE ---");
const search = debounce((query) => {
    console.log("Searching API cho từ khóa:", query);
}, 500);

// Gọi liên tục 4 lần, nhưng chỉ lần cuối cùng chạy (sau khi ngừng 500ms)
search("i");
search("iP");
search("iPh");
search("iPhone 16");


// 4. retry() — Thử lại nếu lỗi
// Thường dùng khi call API mà mạng chập chờn. Hàm sẽ thử lại vài lần trước khi thực sự báo lỗi.
async function retry(fn, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn(); // Cố gắng chạy hàm
        } catch (error) {
            if (attempt === maxAttempts) throw error; // Hết lượt thì văng lỗi thật
            console.log(`Lỗi mạng! Đang thử lại... Lần ${attempt}/${maxAttempts}`);
        }
    }
}

// Test cho hàm retry
console.log("\n--- TEST RETRY ---");
let failCount = 0;
const unstableNetworkCall = async () => {
    failCount++;
    if (failCount < 3) {
        throw new Error("Mạng bị rớt!"); // Cố tình gây lỗi 2 lần đầu
    }
    return "Lấy dữ liệu thành công ở lần 3!";
};

// Hàm retry cần gọi bằng .then và .catch vì nó là async
retry(unstableNetworkCall, 3)
    .then(res => console.log(res))
    .catch(err => console.error("Thất bại hoàn toàn:", err.message));