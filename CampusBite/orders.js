// Feature assignment: Youssef Ahmed Abdulkarim / 19003459.
const requested=new URLSearchParams(location.search).get('id');
let order=requested?orders().find(o=>o.id===requested):orders().find(o=>stage(o)<3)||null;
function render(){
  if(!order){
    $('orders-title').textContent='Orders';
    $('order-content').innerHTML='<div class="empty"><p>No active order. When you place one, you can follow it here.</p><a class="btn" href="index.html">Order something</a></div>';
    return;
  }
  $('orders-title').textContent='Order tracking';
  const names=order.method==='pickup'?['Order received','Preparing','Ready for pickup','Collected']:['Order received','Preparing','On the way','Delivered'];
  const descriptions=order.method==='pickup'?['The restaurant has your order','Your food is being made','Collect at the restaurant','Enjoy your meal']:['The restaurant has your order','Your food is being made','Heading to your location','Enjoy your meal'];
  const current=stage(order);
  $('order-content').innerHTML='<section class="status"><small>Status</small><h2>'+names[current]+'</h2></section><section class="card">'+names.map((n,i)=>'<div class="step"><span class="dot '+(i<=current?'done':'')+'">✓</span><div><strong>'+n+'</strong><small>'+descriptions[i]+'</small></div></div>').join('')+'</section>'+
  '<section class="card"><strong>Order '+text(order.id)+'</strong><p>'+text(order.address)+'</p>'+(order.slot?'<p>Pickup time: '+text(order.slot)+'</p>':'')+order.items.map(m=>'<p>'+m.qty+' × '+text(m.name)+'</p>').join('')+'<strong>'+money(order.total)+'</strong><small>Demonstration status – no real delivery is being tracked.</small></section>'+
  (current===3?'<a class="btn" href="feedback.html">Rate your order</a>':'');
}
$('track-form').addEventListener('submit',e=>{
  e.preventDefault();const found=orders().find(o=>o.id.toLowerCase()===$('order-number').value.trim().toLowerCase());
  if(!found){$('track-error').textContent='Order not found.';return;}
  $('track-error').textContent='';order=found;render();
});
render();if(requested&&!order)$('track-error').textContent='Order not found.';
setInterval(()=>{if(order)render();},1000);
