// Feature assignment: Maha Mustafa / 19011407.
let rating=0;
function renderRating(){
  $('rating').innerHTML=[1,2,3,4,5].map(n=>'<button type="button" aria-pressed="'+(n===rating)+'" class="'+(n===rating?'selected':'')+'" data-rating="'+n+'">'+n+' ★</button>').join('');
}
function renderReviews(){
  $('reviews').innerHTML=read('reviews',[]).map(r=>'<section class="card"><strong>'+r.rating+'/5 ★</strong><small>'+text(r.order)+'</small><p class="review">'+text(r.comment)+'</p></section>').join('')||'<p>No reviews yet.</p>';
}
orders().filter(o=>stage(o)===3).forEach(o=>{const option=document.createElement('option');option.value=o.id;option.textContent=o.id;$('review-order').append(option);});
$('rating').addEventListener('click',e=>{const b=e.target.closest('[data-rating]');if(!b)return;rating=Number(b.dataset.rating);renderRating();});
$('feedback-form').addEventListener('submit',e=>{
  e.preventDefault();
  const order=$('review-order').value;const comment=$('comment').value.trim();
  if(!order){$('feedback-message').textContent='Please choose a completed order.';return;}
  if(comment.length < 10){
    $('feedback-message').textContent =
    'Please write a review of at least 10 characters.';
    return;
}
  if(!rating){$('feedback-message').textContent='Please select a rating.';return;}
  if(!comment){$('feedback-message').textContent='Please enter a comment.';return;}
  save('reviews',[{order,rating,comment},...read('reviews',[])]);
  $('comment').value='';rating=0;renderRating();renderReviews();$('feedback-message').textContent='Thank you! Your review was submitted.';
});
renderRating();renderReviews();
