/* 
    Vòng lặp là gì? công việc hay đoạn logic thực hiện lặp đi lặp lại.

    1. FOR: 
        - dùng khi biết trước số lần lặp
        - gồm 3 phần
            + giá trị khởi tạo
            + điều kiện
            + bước nhảy
        - đầu tiên là lấy giá trị khởi tạo đi kiểm tra điều kiện 
            + nếu điều kiện sai thì dừng vòng lặp
            + nếu điều kiện đúng thì thực hiện thân for ==> quay về bước nhảy ==> kiểm tra điều kiện
        -FOR lồng:


    2. while:
        - khi không biết trước số lần lặp
        - cú pháp : while (điều kiện){
        }
        - kiểm tra điều kiện nếu đúng thì chạy, sai thì dừng
        NOTE: phải có điều kiện dừng không thì vòng lặp sẽ vô hạn

    3. do-while
        - khi nào cần lặp ít nhất 1 lần
        - thường trong các bài toán menu
        - cú pháp: do{
        }while()
        - luồng thực thi : khi điều kiện trong while đúng




*/

for(let i =1; i<=10; i++){
    document.write(`Bảng cửu chương ${i}`+ "<br>")
    for(let j =1; j<=10; j++){
        document.write(`${i}x${j}= ${i*j}`+ "<br>" )
    }
}


