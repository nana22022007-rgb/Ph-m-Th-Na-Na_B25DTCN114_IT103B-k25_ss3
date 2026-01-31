let number = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let count = 0;
let late_day = 0;

for (let i = 1; i <= number; i++) {
    let name = prompt("Nhập tên người mượn");
    let bookName = prompt("Nhập tên sách");
    let days;

    do{
        days = parseInt(prompt("Nhập số ngày đã mượn"));
    }while(isNaN(days) || days <1);
    
    if (days<=14) {
        console.log("Trả đúng hạn");
    }else if(days>=15 && days<=21){
        console.log("Trả muộn nhẹ" +" "+  "Phạt nhắc nhở");
        late_day ++;
    }else{
        console.log( "Quá hạn nghiêm trọng" );
        console.log( "Cần ghi biên bản phạt");
        late_day++;
    }
    count ++;
}

console.log("Tổng số lượt trả sách", count);
console.log("Số lượt trả muộn (≥ 15 ngày)",late_day);

