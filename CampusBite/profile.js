// Feature assignment: Mariam Ghozy / 19001579. Profile, address and theme.
$('saved-address').value=read('address','GIU Campus');
$('saved-address').addEventListener('change',()=>{save('address',$('saved-address').value.trim()||'GIU Campus');});
function render(){
  $('history').innerHTML=orders().length?orders().map(o=>'<div class="history-row"><a href="orders.html?id='+encodeURIComponent(o.id)+'"><strong>'+text(o.id)+'</strong></a><p>'+o.items.map(m=>m.qty+' × '+text(m.name)).join(', ')+'</p><strong class="price">'+money(o.total)+'</strong></div>').join(''):'<p>No orders yet. Your past orders will show here.</p>';
  $('theme-toggle').textContent=read('dark',false)?'Switch to light mode':'Switch to dark mode';
}
$('theme-toggle').addEventListener('click',()=>{setTheme(!read('dark',false));render();});
$('clear-history').addEventListener('click',()=>{if(confirm('Clear all saved demo orders and feedback?')){save('orders',[]);save('reviews',[]);render();}});
render();
