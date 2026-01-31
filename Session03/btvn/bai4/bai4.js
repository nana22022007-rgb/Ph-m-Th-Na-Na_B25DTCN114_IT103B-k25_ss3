let count = 0;
let lostBook = 0;
let soldOut = 0;
let high_inventory = 0;
let normal_inventory = 0;

while (true) {
    let choose = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

    if (choose === "không") {
        break;
    } else if (choose !== "có") {
        console.log("Vui lòng nhập lựa chọn có hoặc không");
        continue;
    }

    let codeBook;
    do {
        codeBook = prompt("Nhập mã sách");
    } while (!codeBook);

    let bookName = prompt("Nhập tên sách");

    let number;
    do {
        number = parseInt(prompt("Nhập số lượng thực tế đang có trong kho"));
    } while (isNaN(number) || number < 0);

    let statusBook;
    do {
        statusBook = parseInt(prompt(
            "Tình trạng sách:\n1 - Bình thường\n2 - Mất"
        ));
    } while (statusBook !== 1 && statusBook !== 2);

    if (statusBook === 2) {
        lostBook++;
    } else if (number === 0) {
        soldOut++;
    } else if (number >= 10) {
        high_inventory++;
    } else {
        normal_inventory++;
    }

    count++;
}

console.log(`Tổng số sách đã kiểm kê: ${count} cuốn`);
console.log(`Số sách mất: ${lostBook} cuốn`);
console.log(`Số sách hết hàng: ${soldOut} cuốn`);
