function adminLogin(u,p){
 return fetch('https://YOUR_BACKEND/login',{method:'POST',
 headers:{'Content-Type':'application/json'},
 body:JSON.stringify({username:u,password:p})})
 .then(r=>r.json()).then(d=>localStorage.setItem('token',d.token));
}
function isAdmin(){return !!localStorage.getItem('token');}