// Feature assignment: Khadija Ayman / 19008068. Search and restaurant discovery.
$('home-address').textContent=read('address','GIU Campus');
$('popular').innerHTML=restaurants.map(restaurantCard).join('');
function search(){
  const q=$('search').value.trim().toLowerCase();
  $('home-content').hidden=!!q;$('results').hidden=!q;$('clear-search').hidden=!q;
  if(!q)return;
  const results=restaurants.filter(r=>(r.name+' '+r.subtitle+' '+r.category).toLowerCase().includes(q)||meals.some(m=>m.restaurant===r.id&&m.name.toLowerCase().includes(q)));
  $('matches').innerHTML=results.length?results.map(restaurantCard).join(''):'<p>Nothing matches yet. Try another word or clear the filter.</p>';
}
$('search').addEventListener('input',search);
$('clear-search').addEventListener('click',()=>{$('search').value='';search();$('search').focus();});
$('search').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        $('search').value = '';
        search();
        $('search').focus();
    }
});
// Live API: Open-Meteo. Coordinates approximate the Cairo / new capital area.
const endpoint='https://api.open-meteo.com/v1/forecast?latitude=30.02&longitude=31.74&current=temperature_2m,wind_speed_10m&timezone=Africa%2FCairo';
async function loadWeather(){
  $('weather').textContent='Loading live weather…';
  $('refresh-weather').disabled=true;
  try{
    const response=await fetch(endpoint,{signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw new Error('Weather request failed');
    const data=await response.json();
    if(typeof data.current?.temperature_2m!=='number')throw new Error('Missing temperature');
    $('weather').textContent=data.current.temperature_2m+' °C · Wind '+data.current.wind_speed_10m+' km/h';
  }catch(error){
    $('weather').textContent='Weather unavailable. Please try again when online.';
  }finally{$('refresh-weather').disabled=false;}
}
$('refresh-weather').addEventListener('click',loadWeather);loadWeather();
