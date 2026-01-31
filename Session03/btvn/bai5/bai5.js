let refuse = 0;
let success = 0;
let review = 0;
let count = 0;

while (true) {
    let choose = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

    if (choose === "không") {
        break;
    } else if (choose !== "có") {
        console.log("Vui lòng chỉ nhập lựa chọn có hoặc không");
        continue;
    }

    let name = prompt("Mời nhập tên");
    let codeBook = prompt("Nhập mã sách bạn muốn đặt trước");
    let bookName = prompt("Nhập tên sách");

    let day;
    do {
        day = parseInt(prompt("Nhập số ngày dự kiến chờ"));
    } while (isNaN(day) || day < 1);

    let priority;
    do {
        priority = parseInt(prompt(
            "Chọn đối tượng:\n1 - Sinh viên\n2 - Giảng viên/Nghiên cứu sinh\n3 - Nhân viên thư viện (đặc cách)"
        ));
    } while (priority !== 1 && priority !== 2 && priority !== 3);

    if (day > 45) {
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        refuse++;
    } else if (priority === 3) {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        success++;
    } else if (priority === 2 && day <= 30) {
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        success++;
    } else if (priority === 1 && day <= 21) {
        console.log("Đặt trước thành công");
        success++;
    } else {
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        review++;
    }

    count++;
}

console.log("Tổng số yêu cầu đã xử lý:", count);
console.log("Số yêu cầu được đặt trước thành công:", success);
console.log("Số yêu cầu bị từ chối:", refuse);
console.log("Số yêu cầu chờ xét duyệt:", review);
