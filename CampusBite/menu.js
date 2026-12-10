// Feature assignment: Maha Mustafa / 19011407.
const id=new URLSearchParams(location.search).get('restaurant')||'loaded';
const restaurant=restaurants.find(r=>r.id===id);
function render(){
  if(!restaurant){$('menu-items').textContent='Menu unavailable.';return;}
  const onlyVeg=$('vegetarian').checked;
  $('menu-items').innerHTML=restaurant.groups.map(g=>{
    const matching=meals.filter(m=>m.restaurant===id&&m.group===g.name&&(!onlyVeg||m.vegetarian));
    return matching.length?'<h2>'+text(g.name)+'</h2>'+matching.map(m=>mealCard(m)).join(''):'';
  }).join('')||'<p>No matching meals.</p>';
  updateCartBar();
}
if(restaurant){
  $('restaurant-title').textContent=restaurant.name;$('restaurant-subtitle').textContent=restaurant.subtitle;
  $('restaurant-logo').src='assets/'+restaurant.id+'.png';
}else{$('restaurant-logo').hidden=true;}
$('vegetarian').addEventListener('change',render);bindQuantity($('menu-items'),render);render();
