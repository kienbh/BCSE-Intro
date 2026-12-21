const tabs = [...document.querySelectorAll('[role=tab]')];
const tracks = [
 ['SOFTWARE ENGINEERING','Biến ý tưởng thành phần mềm hoạt động.','Thiết kế, phát triển và triển khai ứng dụng. Học cách xây dựng một sản phẩm, từ cấu trúc dữ liệu đến kiến trúc hệ thống.',['Web & Mobile','Kiến trúc hệ thống','Cloud Computing']],
 ['DATA SCIENCE & AI','Tìm câu trả lời trong dữ liệu.','Khám phá dữ liệu, xây dựng mô hình học máy và phát triển ứng dụng trí tuệ nhân tạo cho các bài toán thực tế.',['Học máy','Computer Vision','Xử lý dữ liệu']],
 ['EMBEDDED SYSTEMS & IoT','Kết nối code với thế giới vật lý.','Lập trình thiết bị, làm việc với cảm biến và kết nối các hệ thống thông minh.',['Vi điều khiển','Cảm biến','IoT']],
 ['INTEGRATED CIRCUIT DESIGN','Hiểu công nghệ từ bên trong chip.','Tìm hiểu thiết kế hệ thống số, mô tả phần cứng và hiện thực hệ thống trên vi mạch.',['Thiết kế số','HDL','Vi mạch']],
 ['FINANCIAL TECHNOLOGY','Ứng dụng công nghệ vào tài chính.','Kết hợp phần mềm và dữ liệu để khám phá các ứng dụng trong lĩnh vực tài chính.',['Dữ liệu','Phần mềm','Tài chính số']]
];
function selectTrack(index, focus = false) {
 tabs.forEach((tab,i) => {tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});
 const [en,title,description,subjects]=tracks[index];
 document.querySelector('#track-en').textContent=en;
 document.querySelector('#track-title').textContent=title;
 document.querySelector('#track-description').textContent=description;
 document.querySelector('#subjects').replaceChildren(...subjects.map(text=>{const span=document.createElement('span');span.textContent=text;return span;}));
 document.querySelector('#track-panel').setAttribute('aria-labelledby',tabs[index].id);
 if(focus) tabs[index].focus();
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTrack(i));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowDown'||event.key==='ArrowRight') next=(i+1)%tabs.length;else if(event.key==='ArrowUp'||event.key==='ArrowLeft') next=(i+tabs.length-1)%tabs.length;else if(event.key==='Home') next=0;else if(event.key==='End') next=tabs.length-1;if(next!==undefined){event.preventDefault();selectTrack(next,true);}});});
document.querySelector('[role=tablist]').setAttribute('aria-orientation','vertical');
const photos=[['room-3204.jpg','Giảng viên hướng dẫn sinh viên tại phòng máy tính 3204','Từ bài giảng đến những dòng code đầu tiên.','Phòng máy tính 3204 · Hòa Lạc'],['workshop.jpg','Bàn điện tử và thiết bị thực hành tại BCSE','Ý tưởng được thử nghiệm trên phần cứng.','Không gian thực hành BCSE'],['room-502.jpg','Phòng máy tính tại cơ sở Mỹ Đình','Một không gian để cùng học và thực hành.','Phòng máy tính 502 · Mỹ Đình']];
let photoIndex=0;
function changePhoto(step){photoIndex=(photoIndex+step+photos.length)%photos.length;const [file,alt,title,caption]=photos[photoIndex];const img=document.querySelector('#lab-photo');img.src='../../public/images/facilities/'+file;img.alt=alt;document.querySelector('#photo-title').textContent=title;document.querySelector('#photo-caption').textContent=caption;document.querySelector('.image-index').textContent=String(photoIndex+1).padStart(2,'0')+' — 03';}
document.querySelector('#photo-caption').setAttribute('aria-live','polite');
document.querySelector('#prev').addEventListener('click',()=>changePhoto(-1));document.querySelector('#next').addEventListener('click',()=>changePhoto(1));
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
