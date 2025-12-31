function payMpesa(phone,amount,order){
 return fetch('https://YOUR_BACKEND/stk',{method:'POST',
 headers:{'Content-Type':'application/json'},
 body:JSON.stringify({phone,amount,order})})
 .then(()=>alert('STK Push sent'));
}