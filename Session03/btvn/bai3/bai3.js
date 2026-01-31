let choose;
let success = 0;
let failing = 0;


while (true) {
    choose = prompt("Có yêu cầu gia hạn mới không? (có/không)").trim();
    if( choose == "không"){
        break;
    }else if(choose !="có" ){
        console.log("Vui lòng chọn có hoặc không");
        continue;
    }
    let name = prompt("Nhập tên bạn");
    let bookName = prompt("Nhập tên sách");
    let days;
    let renewalDate;

    do {
        days = parseInt(prompt("Nhập số ngày đã mượn hiện tại "));
    } while (isNaN(days) || days <1);

    do {
        renewalDate = parseInt(prompt("Nhập số ngày muốn gia hạn thêm"));
    } while (isNaN(renewalDate) || renewalDate <1);

    if(days + renewalDate >60){
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failing ++;
        
    }else if(days>45){
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failing ++;
        
    }else{
        console.log("Gia hạn thành công");
        success ++;

    }
    
}
console.log("Số lần gia hạn thành công",success);
console.log("Số lần gia hạn không thành công ",failing);

