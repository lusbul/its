(()=>{
  const id=/topic-(\d\d)\.html$/.exec(location.pathname)?.[1];
  const zones={
    '01':[['Лабораторії НН ІТС','../laboratories.html'],['Літня школа КМАН','../laboratories.html#schools']],
    '07':[['Матеріально-технічна база НН ІТС','../laboratories.html#equipment'],['Тюнери цифрового мовлення','../projects.html#project-4'],['Передавання HD та UHD «точка — точка»','../projects.html#project-6']],
    '17':[['Відео про літню школу КМАН','https://youtu.be/BpodwPaF3Bw?si=OG5LSG_j60ljE0gp']],
    '18':[['Вісім можливих тем дослідження','../projects.html#ideas']],
    '26':[['Відео та світлини лабораторій','../laboratories.html'],['Можливі учнівські проєкти','../projects.html']],
    '28':[['Дослідження передавання відео HD та UHD','../projects.html#project-6']],
    '32':[['Оптичний тракт цифрового кабельного ТБ','../projects.html#project-8']],
    '33':[['Обладнання для дослідження передавання сигналів','../laboratories.html#equipment'],['Проєкт із волоконно-оптичним трактом','../projects.html#project-8']],
    '35':[['Реальні вимірювальні стенди','../laboratories.html#gallery']],
    '36':[['Дослідження спектрів сигналів із SDR','../projects.html#project-3'],['Завадостійкість навігаційних приймачів','../projects.html#project-1'],['Супутникове ТБ у режимі мультифіду','../projects.html#project-7']],
    '37':[['Макет системи з волоконно-оптичним трактом','../projects.html#project-8']],
    '39':[['Інженерна школа: зв’язок, пайка й ліхтарики','https://www.youtube.com/watch?v=AR4zA6PU5bc&feature=youtu.be']],
    '42':[['Макет супутникової радіонавігації','../projects.html#project-2']],
    '49':[['Оберіть тему майбутнього дослідження','../projects.html#ideas']],
    '51':[['Дослідження навчального радара','../projects.html#project-5'],['Світлини вимірювальних стендів','../laboratories.html#gallery']],
    '53':[['Що показати на захисті','../projects.html#report']],
    '54':[['Відео літньої та інженерної шкіл','../laboratories.html#schools'],['Канали студентської ради НН ІТС','../laboratories.html#contacts']]
  };
  if(!zones[id])return;
  const main=document.querySelector('main.topic');
  if(!main)return;
  const make=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
  const box=make('aside');box.className='its-lesson-resources unit';box.setAttribute('aria-labelledby','lab-resources-title');
  const head=make('h2','Як це досліджують у лабораторії');head.id='lab-resources-title';
  box.append(head);
  const photo={
    '07':['satellite-bench','Спрямовані антени й аналізатор спектра на лабораторному стенді.',780,1040],
    '36':['spectrum-bench','Вимірювальний модуль на штативі та графік сигналу на ноутбуці.',1040,585]
  }[id];
  if(photo){
    const f=make('figure');const im=make('img');im.src='../assets/labs/'+photo[0]+'.webp';im.alt=photo[1];im.width=photo[2];im.height=photo[3];im.loading='lazy';im.decoding='async';
    f.append(im,make('figcaption',photo[1]));box.append(f);
  }
  const list=make('ul');for(const [label,link] of zones[id]){const a=make('a',label);a.href=link;const li=make('li');li.append(a);list.append(li)}
  box.append(list);
  const old=main.querySelector(':scope > section.unit');if(old)old.before(box);else main.append(box);
})();
