function createCart() {
    // Biến "private": Không thể bị truy cập trực tiếp từ bên ngoài
    let items = [];
    let discountPercent = 0;
    let discountFlat = 0;
    
    return {
        // 1. Thêm sản phẩm (nếu đã có → tăng quantity)
        addItem(product, quantity = 1) {
            const existingItem = items.find(item => item.id === product.id);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                // Dùng spread operator để copy data và thêm trường quantity
                items.push({ ...product, quantity });
            }
        },
        
        // 2. Xóa sản phẩm theo id
        removeItem(productId) {
            items = items.filter(item => item.id !== productId);
        },
        
        // 3. Cập nhật số lượng
        updateQuantity(productId, newQuantity) {
            const item = items.find(item => item.id === productId);
            if (item) {
                if (newQuantity <= 0) {
                    this.removeItem(productId);
                } else {
                    item.quantity = newQuantity;
                }
            }
        },
        
        // 4. Tính tổng tiền
        getTotal() {
            const rawTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const totalAfterPercent = rawTotal * (1 - discountPercent / 100);
            const finalTotal = totalAfterPercent - discountFlat;
            return Math.max(0, finalTotal); // Đảm bảo tổng không bị âm
        },
        
        // 5. Áp dụng mã giảm giá
        applyDiscount(code) {
            // Reset lại discount trước khi áp dụng mã mới
            discountPercent = 0;
            discountFlat = 0;
            
            if (code === "SALE10") discountPercent = 10;
            else if (code === "SALE20") discountPercent = 20;
            else if (code === "FREESHIP") discountFlat = 30000;
            else console.log("⚠️ Mã giảm giá không hợp lệ.");
        },
        
        // 6. In giỏ hàng dạng bảng
        printCart() {
            console.log("┌──────────────────────────────────────────────────┐");
            console.log("│ # │ Sản phẩm        │ SL │ Đơn giá      │ Tổng         │");
            
            items.forEach((item, index) => {
                const stt = String(index + 1).padStart(1, " ");
                const name = item.name.padEnd(13, " ");
                const qty = String(item.quantity).padStart(2, " ");
                
                // Format tiền tệ
                const priceStr = item.price.toLocaleString("vi-VN").padStart(12, " ");
                const totalItemStr = (item.price * item.quantity).toLocaleString("vi-VN").padStart(12, " ");
                
                console.log(`│ ${stt} │ ${name} │ ${qty} │ ${priceStr} │ ${totalItemStr} │`);
            });
            
            console.log("├──────────────────────────────────────────────────┤");
            const finalTotalStr = this.getTotal().toLocaleString("vi-VN") + "đ";
            console.log(`│ Tổng cộng:                           ${finalTotalStr.padStart(15, " ")} │`);
            console.log("└──────────────────────────────────────────────────┘");
        },
        
        // 7. Lấy tổng số sản phẩm (tổng quantity)
        getItemCount() {
            return items.reduce((sum, item) => sum + item.quantity, 0);
        },
        
        // 8. Xóa toàn bộ giỏ
        clearCart() {
            items = [];
            discountPercent = 0;
            discountFlat = 0;
        }
    };
}

// =========================================
// CHẠY TEST (Dựa theo yêu cầu đề bài)
// =========================================
const cart = createCart();

// Thêm sản phẩm
cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);
cart.addItem({ id: 3, name: "AirPods Pro", price: 6990000 }, 2);
cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1); // Tăng lên 2

// In ra giỏ hàng lúc đầu
cart.printCart();

// Áp mã giảm giá và in lại
cart.applyDiscount("SALE10");
cart.printCart(); // → Tổng: 59.364.000đ (giảm 10%)

// Test đếm số lượng và xóa
console.log("Số SP:", cart.getItemCount()); // → 4
cart.removeItem(3);
console.log("Sau xóa:", cart.getItemCount()); // → 2