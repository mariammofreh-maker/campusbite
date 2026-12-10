// Feature assignment: Mariam Ghozy / 19001579.
const recent=orders()[0];
if(recent)$('order-notice').innerHTML='<section class="card"><strong>Order update</strong><p>Your most recent order: '+text(recent.id)+'</p><a href="orders.html?id='+encodeURIComponent(recent.id)+'">Track order →</a></section>';
