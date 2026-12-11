/* Single-source archive and homepage news. Edit /data/activities.json only. */
(async function(){
  const archive=document.querySelector('.itemlist');
  const newsSection=document.querySelector('.home-news');
  if(!archive&&!newsSection)return;
  const lang=document.documentElement.lang==='en'?'en':'ja';
  try {
    const response=await fetch('/data/activities.json',{cache:'no-store'});
    if(!response.ok)throw new Error('Unable to load activities');
    const data=await response.json();
    if(!Array.isArray(data[lang]))throw new Error('Invalid activities file');
    const items=data[lang].filter(x=>x&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)
      &&['talk','media','writing'].includes(x.category)&&typeof x.title==='string'&&x.title.trim())
      .sort((a,b)=>b.date.localeCompare(a.date));
    const validUrl=url=>typeof url==='string'&&/^https?:\/\//i.test(url);
    if(archive&&items.length){
      const f=document.createDocumentFragment();
      for(const entry of items){
        const article=document.createElement('article');article.className='itemrow';article.dataset.category=entry.category;
        const date=document.createElement('div');date.className='meta';date.textContent=entry.date;
        const body=document.createElement('div');
        const title=document.createElement('h3');
        if(validUrl(entry.url)){
          const link=document.createElement('a');link.href=entry.url;
          link.target='_blank';link.rel='noopener noreferrer';
          link.textContent=entry.title;link.className='archive-title-link';
          title.appendChild(link);
        }else{title.textContent=entry.title;}
        const label=document.createElement('p');
        label.textContent=({ja:{talk:'講演・登壇',media:'メディア出演・取材',writing:'寄稿・連載'},
          en:{talk:'Talks',media:'Media',writing:'Writing'}})[lang][entry.category];
        body.append(title,label);
        article.append(date,body);f.appendChild(article);
      }
      archive.replaceChildren(f);
      const active=document.querySelector('.chip.on[data-filter]');
      if(active&&active.dataset.filter!=='all')archive.querySelectorAll('.itemrow').forEach(
        row=>row.classList.toggle('media-row-hidden',row.dataset.category!==active.dataset.filter));
    }
    const newsContainer=newsSection?.querySelector('.section-head + div');
    if(newsContainer){
      const featured=items.filter(x=>x.home===true).slice(0,5);
      if(featured.length){
        const f=document.createDocumentFragment();
        for(const entry of featured){
          const row=document.createElement('div');row.className='news-row';
          const date=document.createElement('span');date.className='news-date';date.textContent=entry.date.replace(/-/g,'.');
          const type=document.createElement('span');type.className='news-type';
          type.textContent=lang==='ja'?({talk:'講演',media:'メディア',writing:'執筆'})[entry.category]
            :({talk:'TALK',media:'MEDIA',writing:'WRITING'})[entry.category];
          const title=document.createElement('span');title.className='news-title';
          const link=document.createElement('a');
          link.href=validUrl(entry.url)?entry.url:('/'+lang+'/speaking-media/');
          if(validUrl(entry.url)){link.target='_blank';link.rel='noopener noreferrer';}
          link.textContent=entry.homeTitle||entry.title;
          link.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:3px';
          title.appendChild(link);row.append(date,type,title);f.appendChild(row);
        }
        newsContainer.replaceChildren(f);
      }
    }
  }catch(error){console.warn('Retaining embedded archive/news fallback',error);}
})();
