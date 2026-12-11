// Feature assignment: Khadija Ayman / 19008068.
const type=new URLSearchParams(location.search).get('type')||'food';
const categories={food:['Food','food'],coffee:['Coffee','coffee'],desserts:['Desserts','dessert']};
const [label,img]=categories[type]||categories.food;
const list=restaurants.filter(r=>r.category===(categories[type]?type:'food'));
list.sort((a, b) => a.name.localeCompare(b.name));
$('category-title').textContent=label;$('category-count').textContent = list.length + 
    (list.length === 1 ? ' place on campus' : ' places on campus');
$('category-image').src='assets/'+img+'.png';$('items-title').textContent='All '+label.toLowerCase();
$('restaurant-list').innerHTML=list.map(restaurantCard).join('')||'<p>No restaurants found.</p>';
function render(){
  const ids=list.map(r=>r.id);
  $('items').innerHTML=meals.filter(m=>ids.includes(m.restaurant)).map(m=>mealCard(m,true)).join('')||'<p>No matching meals.</p>';
  updateCartBar();
}
bindQuantity($('items'),render);render();
