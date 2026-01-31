let choose;
let count = 0;
let serious =0;
let medium = 0;
let small = 0;
let propose = 0;
let positive = 0;

while (true) {
    choose = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    if (choose == "không") {
        break;
        
    }else if(choose !== "có"){
        console.log("Vui lòng nhập lựa chọn là có hoặc không");
        continue;
        
    }
    let name;
    do {
        name = prompt("Nhập tên của bạn");
    } while (!name);
    let code = prompt("Nhập mã thẻ của sách");
    let evaluate;
    do {
        evaluate = +prompt("Nhập loại phản hồi 1.Phàn nàn / Khiếu nại  2.Đề xuất cải thiện  3.Phản hồi tích cực / Khen ngợi")
    } while (evaluate !== 1 && evaluate !== 2 && evaluate !==3);
       let content = prompt("Nhập nội dung phản hồi (ngắn gọn)");

    let level;
    if(evaluate ===1){
       do {
            level = parseInt(prompt("Nhập mức độ nghiêm trọng  1.Nhẹ  2.Trung bình  3.Nghiêm trọng "));
       } while (level !== 1 && level !==2 && level !== 3);
    }
    


    if(evaluate ===1){
        if (level ===3) {
            console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
            serious++;
        }else if(level ===2){
            console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            medium++;
        }else if(level ===1){
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
            small++;
        }
    }else if(evaluate ===2){
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
        propose ++;
        
    }else if(evaluate ===3){
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
        positive++;
    }

    count++;
    
}

console.log("Tổng số phản hồi/khiếu nại đã xử lý", count);
console.log("Số khiếu nại nghiêm trọng",serious);
console.log("Số khiếu nại trung bình",medium);
console.log("Số khiếu nại nhẹ",small);
console.log("Số đề xuất cải thiện",propose);
console.log("Số phản hồi tích cực",positive);






