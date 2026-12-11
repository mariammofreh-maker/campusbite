// Feature assignment: Omar Khalil / 19002841.
$('address').value=read('address','GIU Campus');
function render(){
  const items=lines();
  $('checkout').hidden=items.length===0;
  $('cart-items').innerHTML=items.length?items.map(m=>'<article class="meal"><div class="meal-info"><strong>'+text(m.name)+'</strong><small>'+text(m.restaurantName)+'</small><span class="price">'+money(m.price*m.qty)+'</span></div>'+qtyButtons(m.id,m.qty)+'</article>').join(''):
    '<div class="empty"><img src="assets/food.png" alt=""><p>Your cart is empty. Pick something from a menu to start.</p><a class="btn" href="index.html">Browse restaurants</a></div>';
  $('total').textContent=money(total());
}
bindQuantity($('cart-items'),render);render();
$('place-order').addEventListener('click',()=>{
  if(!count())return;
  const address=$('address').value.trim();
const selectedMethod = document.querySelector('input[name=method]:checked');

if (!selectedMethod) {
    $('cart-error').textContent = 'Please select delivery or pickup.';
    return;
}

const method = selectedMethod.value;
$('cart-error').textContent = '';
  if(method==='delivery'&&!address){$('cart-error').textContent='Please enter a delivery location.';return;}
  if(address)save('address',address);
  if(method==='pickup'){location.href='pickup.html';return;}
  const order=createOrder('delivery',address);
  if(order)location.href='orders.html?id='+encodeURIComponent(order.id);
});
