function showQR(){
document.getElementById("qr").innerHTML =
`<img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=8393909925-5@ybl&pn=Draco&cu=INR">`;
}

function buy(){
alert("Order placed – Waiting admin approval");
}