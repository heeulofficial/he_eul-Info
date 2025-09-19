// YouTube embed handling with nocookie + fallback link
const tracks = document.querySelectorAll('.track');
const modal  = document.getElementById('modal');
const close  = document.querySelector('.close');
const iframe = document.getElementById('yt');
const openYT = document.getElementById('openYT');

function toEmbed(url){
  try{
    const u = new URL(url);
    // playlist
    if (u.searchParams.get('list')) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${u.searchParams.get('list')}`;
    }
    // short youtu.be
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/','');
      return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    // watch?v=
    if (u.searchParams.get('v')) {
      return `https://www.youtube-nocookie.com/embed/${u.searchParams.get('v')}`;
    }
    return url;
  }catch(e){
    return url;
  }
}

tracks.forEach(t=>{
  t.addEventListener('click', ()=>{
    const raw = t.getAttribute('data-url');
    const embed = toEmbed(raw);
    iframe.src = embed;
    openYT.href = raw;
    modal.style.display = 'flex';
  });
});

function closeModal(){
  iframe.src = '';
  modal.style.display = 'none';
}
close.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });
