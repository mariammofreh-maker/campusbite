// Shared data and helpers. Demo prices and menus are from the team's PD2 screens.
// Campus restaurant orders are simulated locally; no real payment or delivery.
const restaurants = [
  {id:'loaded',name:'Loaded',subtitle:'Fast food kitchen',category:'food',groups:[
    {name:'Breakfast Menu',items:[
      ['turkey','Turkey Cheese',155,false],['cheddar','Mixed Cheese Cheddar',95,true],
      ['bacon','Beef Bacon Cheese',115,false],['smoked','Smoked Beef Cheese',100,false],
      ['mixed','Mixed Smoked & Cheese',140,false]]},
    {name:'Burger Menu',items:[['burger','Fat Lady Burger Double Beef',140,false]]}]},
  {id:'mulliri',name:'Mulliri',subtitle:'The coffee company',category:'coffee',groups:[
    {name:'Hot Drinks',items:[['tea','Green Tea',63.33,true],['cider','Hot Cider',122.81,true],
      ['sahlab','Sahlab',140.35,true],['pistachio','Sahlab Pistachio',171.05,true]]},
    {name:'Cold Drinks',items:[['americano','Ice Americano',109.65,true]]}]},
  {id:'puro',name:'Puro',subtitle:'Desserts',category:'desserts',groups:[
    {name:'Waffle Stick',items:[['nutella','Waffle Stick – Nutella',160,true],['kinder','Waffle Stick – Kinder',100,true],
      ['waffle-pistachio','Waffle Stick – Pistachio',120,true],['white-choco','Waffle Stick – White Choco',115,true]]},
    {name:'Mini Pancakes',items:[['pancake','Mini Pancakes – Nutella',150,true]]}]}
];
// Convert the compact menu arrays into convenient objects.
const meals = restaurants.flatMap(r => r.groups.flatMap(g => g.items.map(m => ({
  id:m[0],name:m[1],price:m[2],vegetarian:m[3],restaurant:r.id,restaurantName:r.name,group:g.name
}))));
const $ = id => document.getElementById(id);
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('cb-'+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
    try {
        localStorage.setItem('cb-' + key, JSON.stringify(value));
    } catch (error) {
        console.error('Unable to save data:', error);
        alert('Unable to save your changes. Please try again.');
        throw error;
    }
}
function text(value) { // Escape any dynamic text before inserting into HTML.
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function money(value) { return 'EGP '+Number(value).toLocaleString('en-US',{maximumFractionDigits:2}); }
function cart() { return read('cart',{}); }
function lines() {
  const c=cart();
  return meals.filter(m=>c[m.id]>0).map(m=>({...m,qty:c[m.id]}));
}
function count() { return lines().reduce((sum,m)=>sum+m.qty,0); }
function total() { return Math.round(lines().reduce((sum,m)=>sum+m.qty*m.price,0)*100)/100; }
function change(id,amount) {
  const c=cart();
  c[id]=Math.max(0,(c[id]||0)+amount);
  if(!c[id]) delete c[id];
  save('cart',c);
  updateNav();
}
function restaurantCard(r) {
  return '<a class="restaurant" href="menu.html?restaurant='+r.id+'"><img src="assets/'+r.id+'.png" alt=""><div><strong>'+text(r.name)+'</strong><small>'+text(r.subtitle)+'</small></div></a>';
}
function qtyButtons(id,qty) {
  return '<div class="quantity">'+(qty?'<button class="minus" data-id="'+id+'" data-change="-1" aria-label="Decrease '+text(meals.find(m=>m.id===id).name)+'">−</button><strong>'+qty+'</strong>':'')+
    '<button class="plus '+(qty?'active':'')+'" data-id="'+id+'" data-change="1" aria-label="Add '+text(meals.find(m=>m.id===id).name)+'">+</button></div>';
}
function mealCard(m,showRestaurant=false) {
  return '<article class="meal"><img src="assets/'+m.id+'.png" alt=""><div class="meal-info"><strong>'+text(m.name)+'</strong>'+
    (showRestaurant?'<small>'+text(m.restaurantName)+'</small>':'<details class="meal-details"><summary>Details</summary><small>From '+text(m.group)+'; confirm ingredients with the restaurant.</small></details>')+'<span class="price">'+money(m.price)+'</span></div>'+qtyButtons(m.id,cart()[m.id]||0)+'</article>';
}
function bindQuantity(element,render) {
  element.addEventListener('click',e=>{
    const b=e.target.closest('[data-change]');
    if(!b) return;
    change(b.dataset.id,Number(b.dataset.change));
    render();
  });
}
function updateCartBar(){
  const bar=$('cart-bar'); if(!bar) return;
  bar.hidden=count()===0;
  bar.innerHTML='<a href="cart.html">View cart <span>'+count()+' item'+(count()===1?'':'s')+' · '+money(total())+'</span></a>';
}
function orders(){return read('orders',[]);}
function createOrder(method,address,slot=''){
  if(!count()) return null;
  const order={id:'CB-'+Date.now().toString(36).toUpperCase(),method,address,slot,items:lines(),total:total(),created:Date.now()};
  save('orders',[order,...orders()]);save('cart',{});return order;
}
function stage(order){
  // Demo advances every 15 seconds, not a live restaurant tracking service.
  return Math.min(3,Math.max(0,Math.floor((Date.now()-order.created)/15000)));
}
function setTheme(dark){document.body.classList.toggle('dark',dark);save('dark',dark);}
const icons={
 home:'<path d="M3 10 12 2l9 8v11h-6v-7H9v7H3z"/>',
 orders:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4"/>',
 cart:'<path d="M2 4h3l3 12h11l3-9H6M10 20h.01M18 20h.01"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
 profile:'<circle cx="12" cy="7" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2"/>'
};
function updateNav(){
  const nav=$('navigation');if(!nav)return;
  const page=document.body.dataset.page;
  const current=['category','menu','notifications'].includes(page)?'home':page==='pickup'?'cart':page==='feedback'?'profile':page==='index'?'home':page;
  nav.innerHTML=[['home','index.html','Home'],['orders','orders.html','Orders'],['cart','cart.html','Cart'],['profile','profile.html','Profile']].map(([id,href,label])=>
    '<a class="'+(id===current?'active':'')+'" '+(id===current?'aria-current="page"':'')+' href="'+href+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg>'+label+
    (id==='cart'&&count()?'<span id="cart-count">'+count()+'</span>':'')+'</a>').join('');
}
setTheme(read('dark',false));updateNav();
