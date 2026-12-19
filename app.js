const form = document.querySelector("form");

form.addEventListener("submit",function(event){
    event.preventDefault();
    const amount = document.getElementById("amount").value;
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const satang = Math.round(Number(amount)*100);
    if (satang<=0){
        alert("กรุณากรอกจำนวนเงินมากกว่า 0");
        return;
    }
    const [y,m,d]=date.split("-");
    const thaiDate = d+"/"+m+"/"+(Number(y)+543);
    const bath = (satang/100).toFixed(2);
    const typeText = type === "income"?"รายรับ":"รายจ่าย";
    const li = document.createElement("li");
    li.textContent=thaiDate + " "+typeText+" "+ category + " "+bath+" บาท"
    document.getElementById("list").append(li);
    form.reset();
})