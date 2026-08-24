/* ABHAR JEWELLERS — shared frontend interactions */
(function(){
  'use strict';

  const WHATSAPP_NUMBER = '91 8303319334';
  window.ABHAR_WHATSAPP_NUMBER = WHATSAPP_NUMBER;
  const CART_KEY = 'abhar_cart_v1';
  const WISHLIST_KEY = 'abhar_wishlist_v1';

  const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e) { return []; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const money = (n) => '₹ ' + Number(n || 0).toLocaleString('en-IN');
  const slug = (text) => String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');


  const PRODUCT_CATALOG = {"golden-elegance-necklace": ["Golden Elegance Necklace", "Necklaces", "\u20b9 48,500", "Crafted in a refined gold silhouette, designed to bring quiet brilliance to every occasion.", "22K Gold", "Handcrafted finish.", "https://images.unsplash.com/photo-1608043152266-b6b5644b99f5?auto=format&fit=crop&w=900&q=85"], "forever-diamond-ring": ["Forever Diamond Ring", "Rings", "\u20b9 72,000", "A timeless diamond ring with a refined silhouette designed for everyday elegance and special moments.", "18K Gold & Diamond", "Precision-set finish.", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"], "classic-gold-earrings": ["Classic Gold Earrings", "Earrings", "\u20b9 36,800", "Classic gold earrings designed to add understated brilliance to every look.", "22K Gold", "Handcrafted finish.", "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85"], "royal-gold-bracelet": ["Royal Gold Bracelet", "Bracelets", "\u20b9 54,900", "A polished gold bracelet combining graceful proportions with a signature ABHAR finish.", "22K Gold", "Signature finish.", "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"], "diamond-grace-necklace": ["Diamond Grace Necklace", "Necklaces", "\u20b9 89,500", "A graceful necklace balancing luminous detailing with a sophisticated gold silhouette.", "22K Gold", "Handcrafted finish.", "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85"], "royal-solitaire-ring": ["Royal Solitaire Ring", "Rings", "\u20b9 1,12,000", "A statement solitaire silhouette created to make every occasion feel exceptional.", "18K Gold & Diamond", "Precision-set finish.", "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85"], "heritage-gold-bangle": ["Heritage Gold Bangle", "Bangles", "\u20b9 65,500", "A heritage-inspired gold bangle with a rich handcrafted character.", "22K Gold", "Handcrafted finish.", "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85"], "elegant-mangalsutra": ["Elegant Mangalsutra", "Mangalsutra", "\u20b9 58,900", "An elegant mangalsutra balancing traditional symbolism with a refined contemporary silhouette.", "22K Gold", "Signature finish.", "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=85"], "signature-diamond-earrings": ["Signature Diamond Earrings", "Earrings", "\u20b9 76,500", "Refined diamond earrings designed for a polished, luminous finish.", "22K Gold & Diamond", "Precision-set finish.", "https://images.unsplash.com/photo-1611591437134-48d6575c3a48?auto=format&fit=crop&w=900&q=85"], "bridal-gold-necklace": ["Bridal Gold Necklace", "Bridal", "\u20b9 1,48,000", "A statement bridal necklace crafted to bring regal presence to the most unforgettable celebrations.", "22K Gold", "Bridal handcrafted finish.", "https://images.unsplash.com/photo-1620353326231-5a2d6a65529f?auto=format&fit=crop&w=900&q=85"], "classic-diamond-pendant": ["Classic Diamond Pendant", "Necklaces", "\u20b9 42,500", "A refined diamond pendant made for effortless elegance from day to evening.", "18K Gold & Diamond", "Precision-set finish.", "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=85"], "royal-bridal-ring": ["Royal Bridal Ring", "Bridal", "\u20b9 95,000", "A luxurious bridal ring with a bold silhouette and timeless sparkle.", "22K Gold & Diamond", "Bridal handcrafted finish.", "https://images.unsplash.com/photo-1599335623858-622835272313?auto=format&fit=crop&w=900&q=85"]};

  function renderProductDetail(){
    const id = new URLSearchParams(window.location.search).get('id');
    const p = PRODUCT_CATALOG[id] || PRODUCT_CATALOG['golden-elegance-necklace'];
    if(!document.querySelector('.content-page .split-content')) return;
    const wrap=document.querySelector('.content-page .split-content');
    const img=wrap.querySelector('img');
    const eyebrow=wrap.querySelector('.eyebrow');
    const title=wrap.querySelector('h2');
    const desc=wrap.querySelector('h2 + p');
    const price=wrap.querySelector('.shop-price');
    const features=wrap.querySelectorAll('.feature-item');
    if(img){img.src=p[6];img.alt=p[0];img.onerror=function(){this.onerror=null;this.src='https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=85';};}
    if(eyebrow) eyebrow.textContent=(p[1]||'SIGNATURE COLLECTION').toUpperCase();
    if(title) title.textContent=p[0];
    if(desc) desc.textContent=p[3];
    if(price) price.textContent=p[2];
    if(features[0]){features[0].querySelector('h3').textContent=p[4];features[0].querySelector('p').textContent=p[5];}
    if(features[1]){features[1].querySelector('h3').textContent='ABHAR Signature';features[1].querySelector('p').textContent='Designed with intention.';}
    document.title=p[0]+' | ABHAR JEWELLERS';
    const meta=document.querySelector('meta[name="description"]'); if(meta) meta.content='View details of the ABHAR JEWELLERS '+p[0]+' and explore its signature craftsmanship.';
    const og=document.querySelector('meta[property="og:title"]'); if(og) og.content=p[0]+' | ABHAR JEWELLERS';
    const ogd=document.querySelector('meta[property="og:description"]'); if(ogd) ogd.content='Explore the '+p[0]+' from ABHAR JEWELLERS.';
    const ogi=document.querySelector('meta[property="og:image"]'); if(ogi) ogi.content=p[6];
  }

  function updateHeaderCounts(){
    const cart = read(CART_KEY), wishlist = read(WISHLIST_KEY);
    const cartQty = cart.reduce((sum,p)=>sum + Number(p.quantity||1),0);
    document.querySelectorAll('.cart-count').forEach(el=>el.textContent=cartQty);
    document.querySelectorAll('.wishlist-count').forEach(el=>el.textContent=wishlist.length);
  }

  function productFromCard(card){
    const img=card.querySelector('img'); const title=card.querySelector('h3');
    const priceEl=card.querySelector('.shop-price, .price');
    const price=Number((priceEl?.textContent||'0').replace(/[^0-9.]/g,'')) || 0;
    return {id:card.dataset.productId || slug(title?.textContent), name:title?.textContent.trim()||'ABHAR Jewellery', category:card.dataset.category||'', price, image:img?.getAttribute('src')||'', quantity:1};
  }

  function syncHearts(){
    const wishlist=read(WISHLIST_KEY);
    const ids=new Set(wishlist.map(p=>p.id));
    document.querySelectorAll('.shop-card,.jewel-card').forEach(card=>{
      const p=productFromCard(card); const button=card.querySelector('.shop-heart,.heart-btn');
      if(!button) return;
      const liked=ids.has(p.id); button.classList.toggle('liked',liked);
      const icon=button.querySelector('i'); if(icon){icon.classList.toggle('fa-solid',liked);icon.classList.toggle('fa-regular',!liked);}
      button.setAttribute('aria-pressed',liked?'true':'false');
    });
  }

  function toggleWishlist(card, button){
    const product=productFromCard(card); let list=read(WISHLIST_KEY);
    const exists=list.some(p=>p.id===product.id);
    list=exists?list.filter(p=>p.id!==product.id):[...list,product]; write(WISHLIST_KEY,list); syncHearts(); updateHeaderCounts();
    if(button) button.setAttribute('aria-label',(exists?'Remove ':'Add ')+product.name+' '+(exists?'from':'to')+' wishlist');
  }

  function addToCart(product, quantity=1){
    let cart=read(CART_KEY); const found=cart.find(p=>p.id===product.id);
    if(found) found.quantity=Number(found.quantity||1)+Number(quantity||1); else cart.push({...product,quantity:Number(quantity||1)});
    write(CART_KEY,cart); updateHeaderCounts(); renderCart();
  }

  function renderCart(){
    const root=document.querySelector('[data-cart-root]'); if(!root) return;
    const cart=read(CART_KEY);
    if(!cart.length){root.innerHTML='<div class="eyebrow">YOUR BAG</div><h2>Your bag is ready when you are.</h2><p>No products have been added yet. Explore the collection and add a piece to begin.</p><button class="form-submit" onclick="location.href=\'jewellery.html\'">EXPLORE JEWELLERY</button>'; return;}
    const subtotal=cart.reduce((sum,p)=>sum+Number(p.price||0)*Number(p.quantity||1),0);
    root.innerHTML=`<div class="eyebrow">YOUR BAG</div><h2>Selected pieces.</h2><div class="cart-list">${cart.map(p=>`<article class="cart-item" data-id="${p.id}"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category||'ABHAR Jewellery'}</p><div class="cart-item-price">${money(p.price)}</div></div><div class="cart-item-actions"><div class="qty-control"><button type="button" data-qty="-1" aria-label="Decrease quantity">−</button><span>${p.quantity}</span><button type="button" data-qty="1" aria-label="Increase quantity">+</button></div><button type="button" class="cart-remove">REMOVE</button></div></article>`).join('')}</div><div class="cart-summary"><strong>Subtotal</strong><span class="cart-total">${money(subtotal)}</span></div><button class="form-submit" type="button" id="cartCheckout">PROCEED TO ENQUIRE</button>`;
    root.querySelectorAll('.cart-item').forEach(item=
      const id=item.dataset.id;
      item.querySelectorAll('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>{let c=read(CART_KEY);const p=c.find(x=>x.id===id);if(!p)return;p.quantity=Math.max(1,Number(p.quantity)+Number(btn.dataset.qty));write(CART_KEY,c);renderCart();updateHeaderCounts();}));
      item.querySelector('.cart-remove').addEventListener('click',()=>{write(CART_KEY,read(CART_KEY).filter(x=>x.id!==id));renderCart();updateHeaderCounts();});
    });
    root.querySelector('#cartCheckout')?.addEventListener('click',()=>window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello ABHAR Jewellers, I would like to enquire about the items in my cart.')}`,'_blank','noopener,noreferrer'));
  }

  function renderWishlist(){
    const root=document.querySelector('[data-wishlist-root]'); if(!root) return;
    const list=read(WISHLIST_KEY);
    if(!list.length){root.innerHTML='<div class="eyebrow">YOUR WISHLIST</div><h2>Pieces worth remembering.</h2><p>Your wishlist is currently empty. Tap the heart on any product to save it here.</p><div class="info-grid"><div class="info-card"><i class="fa-regular fa-heart"></i><h3>Save favourites</h3><p>Keep your most-loved pieces together for later.</p></div><div class="info-card"><i class="fa-solid fa-arrow-right"></i><h3>Explore jewellery</h3><p>Discover rings, earrings, necklaces and more.</p></div></div>'; return;}
    root.innerHTML=`<div class="eyebrow">YOUR WISHLIST</div><h2>Pieces worth remembering.</h2><div class="wishlist-list">${list.map(p=>`<article class="wishlist-item" data-id="${p.id}"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category||'ABHAR Jewellery'}</p><div class="cart-item-price">${money(p.price)}</div></div><div class="cart-item-actions"><button type="button" class="form-submit add-wish-cart">ADD TO CART</button><button type="button" class="wishlist-remove">REMOVE</button></div></article>`).join('')}</div>`;
    root.querySelectorAll('.wishlist-item').forEach(item=>{const id=item.dataset.id;const p=list.find(x=>x.id===id);item.querySelector('.add-wish-cart').addEventListener('click',()=>addToCart(p));item.querySelector('.wishlist-remove').addEventListener('click',()=>{write(WISHLIST_KEY,read(WISHLIST_KEY).filter(x=>x.id!==id));renderWishlist();syncHearts();updateHeaderCounts();});});
  }

  document.addEventListener('DOMContentLoaded',()=>{
    const header=document.getElementById('header');
    if(header){ const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>80); onScroll(); window.addEventListener('scroll',onScroll,{passive:true}); }
    window.openMenu=()=>document.getElementById('mobileMenu')?.classList.add('active');
    window.closeMenu=()=>document.getElementById('mobileMenu')?.classList.remove('active');
    document.querySelectorAll('#mobileMenu a').forEach(a=>a.addEventListener('click',window.closeMenu));

    // Product details: always open the exact product that was clicked.
    document.addEventListener('click',(e)=>{
      const details=e.target.closest('.shop-actions .primary');
      if(details){
        const card=details.closest('.shop-card');
        if(card?.dataset.productId){
          e.preventDefault();
          e.stopPropagation();
          window.location.href='product.html?id='+encodeURIComponent(card.dataset.productId);
          return;
        }
      }
    }, true);

    document.addEventListener('click',(e)=>{
      const heart=e.target.closest('.shop-heart,.heart-btn');
      if(heart){e.preventDefault();const card=heart.closest('.shop-card,.jewel-card');if(card)toggleWishlist(card,heart);return;}
      const add=e.target.closest('.add-to-cart');
      if(add){e.preventDefault();const card=add.closest('.shop-card,.jewel-card');if(card){addToCart(productFromCard(card));add.textContent='ADDED TO CART';setTimeout(()=>add.textContent='ADD TO CART',1200);}return;}
      const quick=e.target.closest('.jewel-card .quick-view');
      if(quick){e.preventDefault();const card=quick.closest('.jewel-card');if(card){addToCart(productFromCard(card));quick.textContent='ADDED TO CART';setTimeout(()=>quick.textContent='QUICK VIEW',1200);}}
    });

    document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=(btn.dataset.filter||'all').toLowerCase();document.querySelectorAll('.shop-card').forEach(c=>{const ok=f==='all'||(c.dataset.category||'').toLowerCase()===f;c.classList.toggle('is-hidden',!ok);c.style.display=ok?'':'none';});}));

    const searchInput=document.querySelector('[data-product-search], #searchInput');
    if(searchInput){searchInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();document.querySelector('#searchResults')?.scrollIntoView({behavior:'smooth',block:'start'});}});searchInput.addEventListener('input',()=>{const q=searchInput.value.trim().toLowerCase();let visible=0;document.querySelectorAll('.shop-card').forEach(c=>{const text=((c.querySelector('h3')?.textContent||'')+' '+(c.dataset.category||'')+' '+(c.querySelector('.shop-card-body p')?.textContent||'')).toLowerCase();const ok=!q||text.includes(q);c.classList.toggle('is-hidden',!ok);c.style.display=ok?'':'none';if(ok)visible++;});let empty=document.querySelector('.search-empty');if(!visible){if(!empty){empty=document.createElement('div');empty.className='search-empty';document.querySelector('.shop-grid')?.appendChild(empty);}empty.textContent='No jewellery matched your search.';}else empty?.remove();});}

    document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();alert('Thank you. This frontend form is ready for backend integration.');}));
    document.querySelectorAll('.footer-subscribe').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(form.checkValidity()){alert('Thank you for joining ABHAR.');form.reset();}}));
    document.querySelector('.footer-top-btn')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});

    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{a.href=`https://wa.me/${WHATSAPP_NUMBER}`;});
    document.querySelectorAll('.store-detail .fa-phone').forEach(icon=>{const p=icon.parentElement?.querySelector('p');if(p)p.textContent='+91 8303319334';});

    // Real appointment form on the homepage: one canonical WhatsApp number.
    const appointmentForm=document.getElementById('appointmentForm');
    if(appointmentForm){appointmentForm.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('appName')?.value.trim()||'';const phone=document.getElementById('appPhone')?.value.trim()||'';const interest=document.getElementById('appInterest')?.value||'';const date=document.getElementById('appDate')?.value||'';const message=document.getElementById('appMessage')?.value.trim()||'No additional message';if(phone.length!==10){alert('Please enter a valid 10 digit phone number.');return;}const text=`Hello ABHAR Jewellers,\n\nI would like to book a jewellery consultation.\n\nName: ${name}\nPhone: ${phone}\nInterested In: ${interest}\nPreferred Date: ${date}\nMessage: ${message}`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');});}
    const dateInput=document.getElementById('appDate');if(dateInput)dateInput.min=new Date().toISOString().split('T')[0];
    const phoneInput=document.getElementById('appPhone');if(phoneInput)phoneInput.addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').slice(0,10);});

    // Graceful online-image fallback: if a third-party product image fails,
    // swap it for a relevant jewellery image without breaking the layout.
    const imageFallbacks = {
      ring: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
      necklace: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85',
      earring: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
      bracelet: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85',
      bangle: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85',
      jewellery: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=85'
    };
    const pickImageFallback=(img)=>{
      const text=((img.alt||'')+' '+(img.closest('[data-category]')?.dataset.category||'')).toLowerCase();
      if(text.includes('ring')) return imageFallbacks.ring;
      if(text.includes('necklace')||text.includes('pendant')) return imageFallbacks.necklace;
      if(text.includes('earring')) return imageFallbacks.earring;
      if(text.includes('bracelet')) return imageFallbacks.bracelet;
      if(text.includes('bangle')) return imageFallbacks.bangle;
      return imageFallbacks.jewellery;
    };
    document.querySelectorAll('img').forEach(img=>{
      img.addEventListener('error',()=>{
        if(img.dataset.fallbackApplied==='1') return;
        img.dataset.fallbackApplied='1';
        img.src=pickImageFallback(img);
      },{once:true});
    });

    document.querySelectorAll('input,select,textarea').forEach((el,i)=>{if(!el.getAttribute('aria-label') && !el.id && !el.name){el.setAttribute('aria-label',el.getAttribute('placeholder')||`Form field ${i+1}`);}});
    updateHeaderCounts(); syncHearts(); renderCart(); renderWishlist(); renderProductDetail();
  });

  window.ABHAR_CART_KEY=CART_KEY; window.ABHAR_WISHLIST_KEY=WISHLIST_KEY;
})();
