document.getElementById("loanForm").addEventListener("submit",function(e){

e.preventDefault();

let income=parseFloat(document.getElementById("income").value);

let loan=parseFloat(document.getElementById("loan").value);

let credit=document.getElementById("credit").value;

let result=document.getElementById("result");

if(credit=="1" && income>30000 && loan<500000){

result.innerHTML="✅ Loan Approved";

result.className="success";

}
else{

result.innerHTML="❌ Loan Rejected";

result.className="reject";

}

});