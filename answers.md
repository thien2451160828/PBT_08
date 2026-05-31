## PHẦN A — KIỂM TRA ĐỌC HIỂU

### Câu A1 (5đ) — Function Declaration vs Expression vs Arrow

**1. Function Declaration (Khai báo hàm truyền thống):**
```javascript
function tinhThueBaoHiem_Decl(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue: thue, thuc_nhan: luong - thue };
}