// Generate the mock from existing BCSE data/components. No production source is modified.
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const root=path.resolve(__dirname,'../..');
const ts=require(path.join(root,'node_modules/typescript'));
const React=require(path.join(root,'node_modules/react'));
const {renderToStaticMarkup}=require(path.join(root,'node_modules/react-dom/server'));
const resolve=Module._resolveFilename;
Module._resolveFilename=function(request,parent,...args){return resolve.call(this,request.startsWith('@/')?path.join(root,request.slice(2)):request,parent,...args);};
for(const ext of ['.ts','.tsx']) require.extensions[ext]=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText,file);
const a=require(path.join(root,'data/curriculum-135.ts'));
const b=require(path.join(root,'data/curriculum-152.ts'));
const {specializations}=require(path.join(root,'data/specializations.ts'));
const colors={'software-engineering':'se','data-science-ai':'ai','embedded-iot':'iot','integrated-circuit':'ic','financial-technology':'ft'};
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data={135:{structure:a.programStructure135,years:a.yearBlocks135},152:{structure:b.programStructure152,years:b.yearBlocks152}};
for(const [key,value] of Object.entries(data)){
 if(value.structure.creditBlocks.reduce((sum,block)=>sum+block.credits,0)!==Number(key))throw Error('Credit total mismatch '+key);
 const Component=require(path.join(root,'components/curriculum/'+(key==='135'?'CurriculumFlow':'CurriculumFlow152')+'.tsx')).default;
 const props={creditBlocks:value.structure.creditBlocks,totalCredits:Number(key)};
 if(key==='152') props.directions=specializations.map(s=>({group:s.name.vi,nameEN:s.nameEN,careers:s.careers,color:colors[s.id],items:s.courses}));
 const markup=renderToStaticMarkup(React.createElement(Component,props));
 const html=`<!doctype html><html lang="vi" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BCSE · Khung ${key} tín chỉ</title><link rel="stylesheet" href="curriculum.css"><script src="curriculum.js" defer></script></head><body><nav class="flow-nav"><a href="v3.html#curriculum">← Trở về trang chủ mock</a><span>KHUNG ${key} TÍN CHỈ · KẾ THỪA SƠ ĐỒ SV08</span><button id="flow-theme">Đổi sáng / tối</button></nav><main>${markup}</main></body></html>`;
 fs.writeFileSync(path.join(__dirname,`curriculum-${key}.html`),html);
}
fs.writeFileSync(path.join(__dirname,'curriculum-data.js'),'window.BCSE_CURRICULUM='+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
let html=fs.readFileSync(path.join(__dirname,'v2.html'),'utf8');
function replace(from,to){if(!html.includes(from))throw Error('Missing template anchor '+from);html=html.replace(from,to);}
replace('Mock 02','Mock 03');replace('THỬ NGHIỆM 02','THỬ NGHIỆM 03');replace('href="index.html">So với bản 01','href="v2.html">So với bản 02');
replace('<link rel="stylesheet" href="v2.css">','<link rel="stylesheet" href="v2.css"><link rel="stylesheet" href="v3.css">');
replace('<script src="v2.js" defer></script>','<script src="v2.js" defer></script><script src="curriculum-data.js" defer></script><script src="v3.js" defer></script>');
replace('<a href="#program">Đào tạo</a>','<a href="#curriculum">Khung chương trình</a>');
replace('<a class="button" href="#program">Khám phá chương trình','<a class="button" href="#curriculum">Khám phá chương trình');
replace('Không gian<br>của sinh viên.','Không gian của sinh viên.');
replace('Tất cả<br>dịch vụ','Tất cả dịch vụ');
const curriculum=`<section class="shell section curriculum" id="curriculum" aria-labelledby="curriculum-title">
<div class="section-head"><div><p class="eyebrow"><span class="gold">01</span> / KHUNG CHƯƠNG TRÌNH</p><h2 id="curriculum-title">Thấy rõ lộ trình.<br><span class="muted">Chủ động việc học.</span></h2></div><p>Từ khối kiến thức chung đến định hướng và tốt nghiệp.<br>Chọn đúng khóa để xem chương trình của bạn.</p></div>
<div class="framework-toolbar"><div class="framework-switch" role="group" aria-label="Chọn khung chương trình"><button data-framework="135" aria-pressed="true">Từ khóa 2026 <b>135 TC</b></button><button data-framework="152" aria-pressed="false">Khóa 2025 trở về trước <b>152 TC</b></button></div><a id="full-curriculum" href="curriculum-135.html">Mở sơ đồ đầy đủ 8 học kỳ ↗</a></div>
<div class="credit-layout"><div class="credit-total"><strong id="credit-total">135</strong><span>TÍN CHỈ<br>4 năm · 8 học kỳ</span></div><div class="credit-breakdown"><div id="credit-bar" aria-hidden="true"></div><ul id="credit-legend" aria-label="Phân bổ tín chỉ"></ul></div></div>
<div class="year-tabs" role="tablist" aria-label="Năm học"></div>
<div class="year-detail" role="tabpanel" id="year-panel" tabindex="0" aria-labelledby="year-1"><div class="year-heading"><div><p class="eyebrow" id="year-label">NĂM 1</p><h3 id="year-title"></h3><p id="year-theme"></p></div><p class="plan-note">Lộ trình gợi ý theo dữ liệu chương trình.<br>Điều chỉnh kế hoạch cùng cố vấn học tập.</p></div><div id="semesters" class="semesters"></div></div>
<p class="curriculum-footnote">Sơ đồ đầy đủ giữ các mã học phần, môn tiên quyết, nhóm tự chọn, học kỳ hè và phương án tốt nghiệp của SV08.</p>
</section>`;
replace('<section class="shell section program" id="program">',curriculum+'\n<section class="shell section program" id="program">');
replace('<span class="gold">01</span> / ĐÀO TẠO','<span class="gold">02</span> / ĐỊNH HƯỚNG CHUYÊN NGÀNH');
replace('<span class="gold">02</span> / NGHIÊN CỨU LIÊN NGÀNH','<span class="gold">03</span> / NGHIÊN CỨU LIÊN NGÀNH');
replace('<span>Mock 02 · 10/2026</span>','<span>Mock 03 · 10/2026</span>');
const philosophy=`<section class="shell section philosophy" aria-labelledby="philosophy-title"><div class="section-head"><div><p class="eyebrow"><span class="gold">04</span> / TRIẾT LÝ ĐÀO TẠO</p><h2 id="philosophy-title">Học công nghệ.<br><span class="muted">Mở rộng cách nhìn.</span></h2></div><p>Công nghệ tiên tiến, giáo dục khai phóng và đổi mới sáng tạo hướng đến phát triển bền vững.</p></div><div class="principles"><article><h3>Khai phóng</h3><p>Khuyến khích tư duy phản biện, sáng tạo và tự do học thuật. Việc học mở rộng ra ngoài kiến thức kỹ thuật.</p></article><article><h3>Phát triển bền vững</h3><p>Nghiên cứu và ứng dụng công nghệ vì cộng đồng, từ nông nghiệp đến y tế và giáo dục.</p></article><article><h3>Khoa học liên ngành</h3><p>Kết nối máy tính với những lĩnh vực khác để tìm lời giải cho các vấn đề thực tế.</p></article></div></section>`;
replace('<section class="shell invitation">',philosophy+'<section class="shell invitation">');
fs.writeFileSync(path.join(__dirname,'v3.html'),html);
console.log('Generated v3 + curriculum data + both full flowcharts directly from current source. Credit totals verified: 135 / 152.');
