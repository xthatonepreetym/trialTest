function haversine(a,b,c,d){
 const R=6371;
 const dLat=(c-a)*Math.PI/180;
 const dLng=(d-b)*Math.PI/180;
 const x=Math.sin(dLat/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(dLng/2)**2;
 return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));
}
function deliveryFee(km){ return km<=3?100:km<=6?200:300; }