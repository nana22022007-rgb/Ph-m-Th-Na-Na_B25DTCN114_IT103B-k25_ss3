let password = "";
password = prompt("Nhập password");
let flag = true;
let count = 3;
while (password != "admin123") {
    password = prompt(`Mời nhập lại password còn ${count - 1} lần nhập`);
    count--;
    if (count == 1) {
        console.log("Hệ thống bị khóa");
        flag = false;
        break;
    }else if(password === "admin123"){
        console.log("Đăng nhập thành công");
        break;
    }
}
if (flag) {
    let choose;
    while (choose != 3) {
        choose = +prompt("mời nhập lựa chọn  1.Nhập lô sách mới \ 2.Vẽ sơ đồ kệ sách - Sử dụng Nested Loop \ 3.Thoát ");
        switch (choose) {
            case 1:
                let number =prompt( "Bạn muốn nhập bao nhiêu cuốn sách?");
                sum =0;
                for (let i = 0; i < number; i++) {
                    let price = parseInt(prompt("Nhập giá tiền của cuốn sách thứ ",i));
                    if (price === 0 || price <0) {
                        console.log("Lỗi!");
                        continue;  
                    }
                    sum+=price;
                }
                console.log("Tổng giá trị nhập kho đợt này là: ",sum);
                
                break;
            case 2:
                for (let i = 1; i <=3; i++) {
                    for (let j = 1; j <=5; j++) {
                        if (i === 2 && j ===3) {
                            console.log(`Khu vực ${i} - Kệ ${j}` + "(Đang sửa chữa)");
                        }
                        console.log(`Khu vực ${i} - Kệ ${j}`);
                        
                    }
                    
                }
                
                break;
            case 3:
                console.log("Hẹn gặp lại!");
                break;

            default:
                console.log("Lựa chọn không hợp lệ");
                break;
        }
    }

}