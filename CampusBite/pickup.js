// Feature assignment: Mariam Ghozy / 19001579. Pickup is retained from PD1.
const slots=['12:00','12:15','12:30','12:45','13:00','13:15'];
let selected='';
const today=new Date();const date=String(today.getFullYear())+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
$('pickup-date').min=date;$('pickup-date').value=date;
function render(){
  $('slots').innerHTML=slots.map(s=>'<button type="button" '+(s==='12:30'?'disabled title="Fully booked"':'')+' class="'+(selected===s?'selected':'')+'" data-slot="'+s+'">'+s+(s==='12:30'?' · Full':'')+'</button>').join('');
  $('pickup-summary').innerHTML=lines().map(m=>'<p>'+m.qty+' × '+text(m.name)+' — '+text(m.restaurantName)+'</p>').join('')+'<strong>'+money(total())+'</strong>';
  $('chosen-time').textContent=selected?'Pickup: '+$('pickup-date').value+' at '+selected:'No time selected';
}
$('slots').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(!b||b.disabled)return;selected=b.dataset.slot;$('pickup-error').textContent='';render();});
$('pickup-date').addEventListener('change',render);
$('confirm').addEventListener('click',()=>{
  if(!count()){$('pickup-error').textContent='Your cart is empty.';return;}
  if(!selected||!$('pickup-date').value||$('pickup-date').value<date){$('pickup-error').textContent='Please select a valid date and pickup time.';return;}
  const order=createOrder('pickup',lines().map(m=>m.restaurantName).filter((v,i,a)=>a.indexOf(v)===i).join(', '),$('pickup-date').value+' '+selected);
  location.href='orders.html?id='+encodeURIComponent(order.id);
});
render();
