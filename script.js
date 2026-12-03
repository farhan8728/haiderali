const toggle=document.getElementById('toggle');const nav=document.getElementById('nav');
toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.textContent=nav.classList.contains('open')?'✕':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();
 const name=document.getElementById('visitorName').value.trim();
 const phone=document.getElementById('visitorPhone').value.trim();
 const subject=document.getElementById('subject').value;
 const message=document.getElementById('message').value.trim();
 const body=`আদাব। আমি আইনি পরামর্শের জন্য যোগাযোগ করছি।\n\nনাম: ${name}\nমোবাইল নম্বর: ${phone}\nসমস্যার ধরন: ${subject}\nবিস্তারিত: ${message}\n\nঅনুগ্রহ করে যোগাযোগ করবেন।`;
 const url='https://wa.me/8801712730501?text='+encodeURIComponent(body);
 window.open(url,'_blank','noopener,noreferrer');
});
