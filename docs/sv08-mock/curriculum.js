document.querySelector('#flow-theme').addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';});
// Restore the original print handler after server rendering the existing React components.
document.querySelectorAll('.cf-tool').forEach(button=>button.addEventListener('click',()=>{
 const root=button.closest('.cflow,.cflow152');root.classList.add('cf-printing');document.body.classList.add('cflow-printing');
 const cleanup=()=>{root.classList.remove('cf-printing');document.body.classList.remove('cflow-printing');};
 window.addEventListener('afterprint',cleanup,{once:true});try{window.print();}finally{cleanup();}
}));
document.querySelectorAll('.cf-board-scroll,.cf-dc-scroll,.cf-branch-scroll').forEach(region=>{region.tabIndex=0;region.setAttribute('role','region');region.setAttribute('aria-label','Sơ đồ chương trình — dùng phím mũi tên để cuộn ngang');});
