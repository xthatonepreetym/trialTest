const {BrowserRouter,Routes,Route,Link}=ReactRouterDOM;

function App(){
 const [branch,setBranch]=React.useState(BRANCHES[0]);
 const [cart,setCart]=React.useState([]);
 const [loc,setLoc]=React.useState({lat:-1.29,lng:36.82});

 function add(item){
  const found=cart.find(i=>i.id===item.id);
  found ? found.qty++ : cart.push({...item,qty:1});
  setCart([...cart]);
 }
 function remove(id){
  setCart(cart.filter(i=>i.id!==id));
 }

 const km=haversine(branch.lat,branch.lng,loc.lat,loc.lng);
 const delivery=deliveryFee(km);
 const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const total=subtotal+delivery;

 React.useEffect(()=>{
  const map=new google.maps.Map(document.getElementById('map'),{
   center:loc,zoom:13});
  map.addListener('click',e=>setLoc({lat:e.latLng.lat(),lng:e.latLng.lng()}));
 },[]);

 return (
 <BrowserRouter>
  <nav className="bg-red-600 text-white p-4 flex justify-between">
   <b>{branch.name}</b>
   <select onChange={e=>setBranch(BRANCHES.find(b=>b.id==e.target.value))}>
    {BRANCHES.map(b=><option value={b.id}>{b.name}</option>)}
   </select>
   <Link to="/admin">Admin</Link>
  </nav>

  <Routes>
   <Route path="/" element={
    <div className="p-4">
     <div id="map" className="h-56 mb-3"></div>

     <button onClick={()=>add({id:1,name:'Burger',price:500})}
      className="bg-gray-800 text-white p-2">Add Burger</button>

     <div className="mt-4">
      {cart.map(i=>(
       <div className="flex justify-between">
        <span>{i.name} x {i.qty}</span>
        <button onClick={()=>remove(i.id)}>Remove</button>
       </div>
      ))}
     </div>

     <p>Subtotal: {subtotal}</p>
     <p>Delivery: {delivery}</p>

     <button onClick={()=>payMpesa('254701889900',total,{cart,branch,loc})}
      className="bg-green-600 text-white p-3 mt-2">Pay {total}</button>
    </div>
   }/>

   <Route path="/admin" element={<Admin/>}/>
  </Routes>
 </BrowserRouter>
 );
}

function Admin(){
 const [orders,setOrders]=React.useState([]);
 React.useEffect(()=>{
  fetch('https://YOUR_BACKEND/orders',{headers:{Authorization:localStorage.getItem('token')}})
  .then(r=>r.json()).then(setOrders);
 },[]);

 function update(id,status){
  fetch('https://YOUR_BACKEND/status',{method:'POST',
   headers:{'Content-Type':'application/json',Authorization:localStorage.getItem('token')},
   body:JSON.stringify({id,status})});
 }

 return (
 <div className="p-4">
  {orders.map(o=>(
   <div className="border p-2 mb-2">
    <p>Status: {o.status}</p>
    <button onClick={()=>update(o.id,'cooking')}>Cooking</button>
    <button onClick={()=>update(o.id,'delivered')}>Delivered</button>
   </div>
  ))}
 </div>
 );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);