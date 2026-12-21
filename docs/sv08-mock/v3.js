const frameworks=window.BCSE_CURRICULUM;
let selectedFramework='135',selectedYear=0;
const swatches=['#8da5ce','#b99bdf','#5cc5de','#6bb6c7','#719cff','#d5b486','#7bc4a1'];
function el(tag,text,className){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;}
function updateYear(index,focus=false){
 selectedYear=index;const year=frameworks[selectedFramework].years[index];
 document.querySelectorAll('.year-tabs button').forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;if(focus&&i===index)button.focus();});
 document.querySelector('#year-panel').setAttribute('aria-labelledby','year-'+year.year);
 document.querySelector('#year-label').textContent='NĂM '+year.year;
 document.querySelector('#year-title').textContent=year.title;
 document.querySelector('#year-theme').textContent=year.theme;
 document.querySelector('#semesters').replaceChildren(...year.semesters.map(semester=>{
  const article=el('article',undefined,'semester'),header=el('header');const graduation=semester.semester===8;header.append(el('h4','Học kỳ '+semester.semester),el('span',semester.credits===undefined?'Bắt buộc & tự chọn':semester.credits+(graduation?' TC tốt nghiệp':' TC bắt buộc')));article.append(header);
  for(const [key,label,cls] of [['required',graduation?'PHƯƠNG ÁN TỐT NGHIỆP':'BẮT BUỘC & HỌC PHẦN ĐIỀU KIỆN',''],['elective','TỰ CHỌN','elective']]){if(semester[key].length){article.append(el('h5',label,cls));const list=el('ul');list.append(...semester[key].map(text=>el('li',text)));article.append(list);}}
  if(semester.note)article.append(el('p',semester.note,'semester-note'));return article;
 }));
}
function updateFramework(key){selectedFramework=key;const {structure,years}=frameworks[key];
 document.querySelectorAll('[data-framework]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.framework===key)));
 document.querySelector('#credit-total').textContent=structure.totalCredits;
 document.querySelector('#full-curriculum').href='curriculum-'+key+'.html';
 document.querySelector('#credit-bar').replaceChildren(...structure.creditBlocks.map((block,i)=>{const segment=el('span');segment.style.flex=String(block.credits);segment.style.setProperty('--segment',swatches[i]);return segment;}));
 document.querySelector('#credit-legend').replaceChildren(...structure.creditBlocks.map((block,i)=>{const item=el('li');item.style.setProperty('--segment',swatches[i]);item.append(el('span',block.name),el('b',block.credits+' TC'));return item;}));
 document.querySelector('.year-tabs').replaceChildren(...years.map((year,i)=>{const button=el('button');button.id='year-'+year.year;button.setAttribute('role','tab');button.setAttribute('aria-controls','year-panel');button.append(el('span','NĂM '+year.year+' / HK '+year.semesters.map(s=>s.semester).join('–')),el('b',year.title));button.addEventListener('click',()=>updateYear(i));button.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(i+1)%4;else if(event.key==='ArrowLeft')next=(i+3)%4;else if(event.key==='Home')next=0;else if(event.key==='End')next=3;if(next!==undefined){event.preventDefault();updateYear(next,true);}});return button;}));updateYear(selectedYear);
}
document.querySelectorAll('[data-framework]').forEach(button=>button.addEventListener('click',()=>updateFramework(button.dataset.framework)));
updateFramework(selectedFramework);
