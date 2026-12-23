/* shared script for every page: each block fills its element only if the page has it */
{
const $=id=>document.getElementById(id)||{};
const li=(y,t,s,u)=>`<li><span class="y">${y}</span><div><div class="t">${u?`<a href="${u}">${t}</a>`:t}</div><div class="s">${s}</div></div></li>`;
const pubs=[
 [2023,"Scolarisation obligatoire et fécondité des femmes en Indonésie","Revue d’économie du développement, 5(3), 45–49","https://shs.cairn.info/revue-d-economie-du-developpement-2023-3-page-45?lang=fr"],
 [2023,"Is there a gender gap in health among migrants in Russia?","with S. Pellet · Journal of Development Studies, 59(12), 1927–1948","https://www.tandfonline.com/eprint/748VZTA6YADYI4CDJ2YZ/full?target=10.1080/00220388.2023.2253986"],
 [2023,"Labor Migrants at Risk: Formal and Informal Insurance Strategies among Central Asians in Moscow","with S. Pellet · Revue Européenne des Migrations Internationales, 39(1), 101–129","https://journals.openedition.org/remi/22238"],
 [2022,"Accès à l’assurance et aux réseaux d’entraide de migrants en Russie","with S. Pellet · Revue d’économie du développement, 31(2), 197–202","https://www.cairn.info/revue-d-economie-du-developpement-2022-2-page-197.htm"],
 [2022,"Less Debt, More Schooling? Evidence from Cross-Country Micro Data","with M. Ferry and M. Niño-Zarazúa · Journal of Comparative Economics, 50(1), 153–173","https://www.sciencedirect.com/science/article/pii/S0147596721000445"],
 [2020,"Private and Public Education: Do Parents Care about School Quality?","Annals of Economics and Statistics, (137), 117–144","https://www.jstor.org/stable/10.15609/annaeconstat2009.137.0117"],
 [2017,"Better Teachers, Better Results? Evidence from Rural Pakistan","Journal of Development Studies, 53(10), 1697–1713","https://www.tandfonline.com/doi/abs/10.1080/00220388.2016.1265944"]
];
$('pubs').innerHTML=pubs.map(p=>li(...p)).join('');
$('subm').innerHTML=[
 ["","Compulsory Education Shaping Women’s Life Trajectories","Earlier version: ERUDITE Working Paper 2019-15","https://ideas.repec.org/p/eru/erudwp/wp19-15.html"],
 ["","Risk and vulnerability in migration: individual and collective informal strategies","with S. Pellet"],
 ["","How do you feel about integration after naturalization? Evidence from France","with E. Valat"]
].map(p=>li(...p)).join('');

const figs=[
 ["Invisible Barriers: Teachers’ Stereotypes and Students’ Success in Higher Education","with M. Ranerison and E. Valat","France",0],
 ["Leaving Home, Changing Lives? Internal Migration and Women’s Trajectories in Ghana","with H. Bony","Ghana",1],
 ["Big Fish, Small Pond: Relative Education and the Price of Distinction in Indonesian Marriage Markets","with C. Bros","Indonesia",2],
 ["Inequality in Exposure to Air Pollution by Nationality and Occupation","with T. Pham and J-S. Ay","France",3]
];
const roman=["I","II","III","IV","V"];
const c=['#e4e7ff','#ffb4a2','#ff8a72','#ffffff'];
const art=k=>{
 let s='';
 if(k===0){/* grades of two groups of students: a persistent gap */
  for(let i=0;i<5;i++){const h=150-i*12,g=h-38;s+=`<rect x="${50+i*64}" y="${250-h}" width="22" height="${h}" rx="3" fill="${c[0]}"/><rect x="${74+i*64}" y="${250-g}" width="22" height="${g}" rx="3" fill="${c[1]}"/>`}
  s+=`<line x1="36" y1="250" x2="370" y2="250" stroke="${c[0]}" stroke-width="2"/>`}
 if(k===1){/* leaving a village for the city */
  s+=`<path d="M60 210 l25 -22 l25 22 v34 h-50z" fill="${c[0]}"/>`;
  [[270,120,30,124],[306,90,30,154],[342,140,26,104]].forEach(([x,y,w,h])=>s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[0]}"/>`);
  s+=`<path d="M110 200 C170 120 210 210 255 150" fill="none" stroke="${c[1]}" stroke-width="4" stroke-dasharray="10 8"/><path d="M247 140 l14 8 l-12 10" fill="none" stroke="${c[1]}" stroke-width="4"/><circle cx="160" cy="160" r="10" fill="${c[1]}"/><line x1="30" y1="244" x2="380" y2="244" stroke="${c[0]}" stroke-width="2"/>`}
 if(k===2){/* bride price (coin stacks) rising with the bride's education (caps) */
  const cap=(x,y,f)=>`<path d="M${x-26} ${y} l26 -12 l26 12 l-26 12z" fill="${f}"/><path d="M${x-14} ${y+6} v12 q14 8 28 0 v-12" fill="${f}"/><line x1="${x+22}" y1="${y+2}" x2="${x+22}" y2="${y+20}" stroke="${f}" stroke-width="2.5"/>`;
  [2,4,6,9].forEach((n,i)=>{const x=80+i*80,f=i===3?c[1]:c[0];
   for(let k2=0;k2<n;k2++)s+=`<ellipse cx="${x}" cy="${244-k2*14}" rx="26" ry="8" fill="${f}" stroke="#2433a6" stroke-width="2"/>`;
   s+=cap(x,244-(n-1)*14-34,f)});
  s+=`<line x1="30" y1="256" x2="380" y2="256" stroke="${c[0]}" stroke-width="2"/>`}
 if(k===3){/* exposure to pollution: a smokestack over a map of exposure levels */
  for(let r=0;r<4;r++)for(let q=0;q<9;q++){const v=((r*7+q*11)%10)/10;s+=`<rect x="${32+q*38}" y="${120+r*34}" width="34" height="30" fill="${v>.75?c[1]:c[2]}" opacity="${.25+v*.75}"/>`}
  s+=`<rect x="300" y="48" width="22" height="70" fill="${c[0]}"/><circle cx="318" cy="36" r="12" fill="${c[0]}" opacity=".6"/><circle cx="296" cy="22" r="16" fill="${c[0]}" opacity=".45"/><circle cx="268" cy="16" r="18" fill="${c[0]}" opacity=".3"/>`}
 if(k===4){/* perceived vs observed school quality around the 45-degree line */
  s+=`<line x1="40" y1="260" x2="360" y2="40" stroke="${c[0]}" stroke-width="2" stroke-dasharray="6 6"/><line x1="40" y1="260" x2="360" y2="260" stroke="${c[0]}" stroke-width="2"/><line x1="40" y1="260" x2="40" y2="30" stroke="${c[0]}" stroke-width="2"/>`;
  for(let i=0;i<22;i++){const x=55+((i*53)%290),y=245-(x-40)*.69+((i*29)%70-35);s+=`<circle cx="${x}" cy="${y}" r="7" fill="${i==9?c[1]:c[3]}" opacity="${i==9?1:.85}"/>`}}
 if(k===5){/* compulsory schooling: a school, then life events (marriage, first child) pushed later */
  s+=`<path d="M40 150 l45 -34 l45 34 v80 h-90z" fill="${c[0]}"/><rect x="74" y="190" width="22" height="40" fill="#2433a6"/><line x1="85" y1="116" x2="85" y2="86" stroke="${c[0]}" stroke-width="3"/><path d="M85 86 h24 l-6 8 l6 8 h-24z" fill="${c[1]}"/>`;
  s+=`<line x1="150" y1="150" x2="380" y2="150" stroke="${c[0]}" stroke-width="2"/><line x1="150" y1="215" x2="380" y2="215" stroke="${c[1]}" stroke-width="2"/>`;
  [190,240].forEach(x=>s+=`<circle cx="${x}" cy="150" r="11" fill="${c[0]}"/>`);
  [270,330].forEach(x=>s+=`<circle cx="${x}" cy="215" r="11" fill="${c[1]}"/>`);
  s+=`<path d="M200 168 l60 30" stroke="${c[1]}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`}
 if(k===6){/* informal insurance: a network of migrants helping each other */
  const n=[[200,150],[110,90],[300,85],[90,215],[310,220],[200,50],[200,255]];
  n.slice(1).forEach(([x,y])=>s+=`<line x1="200" y1="150" x2="${x}" y2="${y}" stroke="${c[0]}" stroke-width="2.5"/>`);
  [[1,5],[2,5],[3,6],[4,6],[1,3],[2,4]].forEach(([a,b])=>s+=`<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${c[0]}" stroke-width="1.5" opacity=".5"/>`);
  n.forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="${i?16:26}" fill="${i?c[0]:c[1]}"/>`)}
 if(k===7){/* naturalization: an identity card with a check mark */
  s+=`<rect x="70" y="70" width="260" height="165" rx="14" fill="none" stroke="${c[0]}" stroke-width="3"/><circle cx="135" cy="140" r="34" fill="${c[0]}"/><rect x="120" y="182" width="30" height="0" fill="none"/>`;
  [[190,115,110],[190,145,90],[190,175,100],[100,205,200]].forEach(([x,y,w])=>s+=`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${c[0]}" opacity=".7"/>`);
  s+=`<circle cx="320" cy="78" r="32" fill="${c[1]}"/><path d="M305 79 l11 11 l20 -22" fill="none" stroke="#2433a6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`}
 return `<svg viewBox="0 0 400 300" aria-hidden="true">${s}</svg>`;
};
$('figs').innerHTML=figs.map((f,i)=>`<div class="fig">${art(f[3])}<small>${f[2]}</small><h3>${f[0]}</h3><small>${f[1]}</small></div>`).join('');

const submfigs=[
 ["Compulsory Education Shaping Women’s Life Trajectories","Earlier version: <a href=\"https://ideas.repec.org/p/eru/erudwp/wp19-15.html\">ERUDITE Working Paper 2019-15</a>","Indonesia",5],
 ["Risk and Vulnerability in Migration: Individual and Collective Informal Strategies","with S. Pellet","Russia",6],
 ["How Do You Feel About Integration After Naturalization? Evidence from France","with E. Valat","France",7]
];
$('submfigs').innerHTML=submfigs.map(f=>`<div class="fig">${art(f[3])}<small>${f[2]}</small><h3>${f[0]}</h3><small>${f[1]}</small></div>`).join('');



const courses=[
 ["Development Microeconomics","MSc 1 · UGE · in English",2026,2027],
 ["Applied Econometrics","MSc 2 · UGE / UPEC · in English",2022,2027],
 ["Development Microeconomics","MSc 1 · UPEC · in English",2021,2026],
 ["Development Economics","BSc 3 · UGE",2020,2027],
 ["Impact Evaluation Methodology","MSc 2 · UGE · in English",2020,2027],
 ["Introduction to Research","MSc 1 Data Analyst · UGE",2019,2027],
 ["Cinema and Economics","BSc 1 · UGE",2019,2022],
 ["Impact Evaluation Projects","MSc 1 Data Analyst · UGE",2018,2027],
 ["Macroeconomics","BSc 1 · UGE",2018,2027],
 ["Contemporary Economic Issues","BSc 2 · UGE",2018,2027],
 ["General and Economic Culture","BSc 3 Management · UGE",2018,2022],
 ["Introduction to Economics","BSc 1 · UGE",2018,2020],
 ["Measuring Poverty","MSc 2 · Paris-Dauphine",2017,2018],
 ["Microeconometrics","MSc 1 · Paris-Dauphine",2014,2018],
 ["Applied Econometrics","MSc 2 · Paris-Dauphine",2014,2018],
 ["Microeconomics","BSc 1 · Paris-Dauphine",2016,2018],
 ["Econometrics of Qualitative Variables","MSc 1 · Paris-Dauphine",2015,2016],
 ["Macroeconomics","BSc 3 · Paris-Dauphine",2013,2015],
 ["Oral exams in economics","Prépa · Centre Madeleine Daniélou",2013,2015],
 ["History of Economic Thought","BSc 1 · Paris-Dauphine",2013,2014]
];
const B=2027;
const timeline=(id,list,A,labels)=>{const pc=y=>((y-A)/(B-A)*100).toFixed(2);
 $(id).innerHTML=`<div class="axis"><div></div><div>${labels.map(l=>`<span>${l}</span>`).join('')}</div></div>`+
 list.map(c=>`<div class="row"><div class="c">${c[0]}<small>${c[1]}</small></div><div class="track"><div class="bar${c[3]==B?' on':''}" style="left:${pc(c[2])}%;width:${pc(c[3]-c[2]+A)}%" title="${c[2]}–${c[3]==B?'today':c[3]}"></div></div></div>`).join('');};
timeline('tlall',courses,2013,['2013','2016','2019','2022','today']);
$('nowcourses').innerHTML=courses.filter(c=>c[3]==B).map(c=>`<li>${c[0]}<small>${c[1]}</small></li>`).join('');

$('phd').innerHTML=[
 ["Louise Boisserie","The consequences of the West African Ebola epidemic on the health and trajectories of women and their children","With M. Boltz and Q. Roquebert · Université de Strasbourg · since 2025"],
 ["Mirana Ranerison","Student success and stereotypes in French higher education","With E. Valat · UGE · since 2025"],
 ["Hanna Bony","Four essays on the causes and prevention of domestic violence in developing countries","With C. Bros-Bobin · UGE · since 2024","https://hannabony.com/#home"],
 ["Daniel Pérez Parra","Four Essays on Child Marriage and Development Economics in Sub-Saharan Africa","With C. Bros-Bobin · UGE · defended in 2026","https://dperezparra.github.io/"]
].map(p=>`<div><b>${p[3]?`<a href="${p[3]}">${p[0]} ↗</a>`:p[0]}</b><p><i>${p[1]}</i></p><small>${p[2]}</small></div>`).join('');

$('svc').innerHTML=[
 ["Scientific and editorial committees",["TEPP conference 2027","International Conference on Development Economics (ICDE) 2027","Editorial committee of the <i>Revue d’Économie du Développement</i> special issue on ICDE 2027"]],
 ["Refereeing",["Revue d’Économie Politique","Economics of Education Review","Journal of Development Studies","The European Journal of Health Economics","Compare","Studies in Microeconomics","Spring Meeting of Young Economists"]],
 ["Conferences organised",["AFEDEV Doctoral Development Days, 2026","Thematic day on vulnerabilities and territories, 2026","ERUDITE workshop on making research accessible, 2024","Workshop on death in migratory contexts, 2022","International Conference on pensions, insurance and savings, 2013–2018"]],
 ["Juries and hiring",["PhD examiner: Paris-Dauphine 2024, Gustave Eiffel 2023 and 2021","Six hiring committees, 2020–2023"]]
].map(([h,xs])=>`<div><h3>${h}</h3><ul>${xs.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');

const conf=[
 ["Workshop Gender and Development","Cergy, 2026"],
 ["Welfare & Policy Conference (WAP)","Bordeaux, 2025"],
 ["International Conference on Development Economics (ICDE)","Paris, 2025"],
 ["73rd AFSE Congress","Paris, 2025"],
 ["AFEDEV-APAD day","Paris, 2025"],
 ["ICDE","Paris, 2023"],
 ["Nordic Conference on Development Economics","Gothenburg, 2023"],
 ["71st AFSE Congress","Paris, 2023"],
 ["Applied Microeconomics Days (JMA)","Strasbourg, 2023"],
 ["Development seminar","Bordeaux, 2023"]
];
$('conf').innerHTML=conf.map(c=>`<li>${c[0]}<br><small>${c[1]}</small></li>`).join('');

$('pop').innerHTML=[
 ["2017–20","Immigration and the labour market","Is immigration an opportunity or a threat for jobs in destination countries?<br>→ A Melchior podcast, an interview for La Finance pour tous and a contribution to the video “Dessine-moi l’éco”"],
 ["2020","Education and gender inequality","Why does education matter for the economy, and why do women still earn less than men?<br>→ A Melchior podcast on education and the economy, and an interview for La Finance pour tous on gender inequality"],
 ["2019–22","Book chapters for a wide audience","Short answers to the economic questions in the news<br>→ Six chapters in “Je comprends enfin l’économie” (two volumes) and “L’économie décryptée par BSI Economics”"],
 ["2014–22","BSI Economics","Explaining economic research to a wide audience<br>→ Editorial board member and author of several articles"]
].map(p=>li(...p)).join('');

const talks={"2026": ["Workshop Gender and Development, Cergy"], "2025": ["Welfare & Policy Conference (WAP), Bordeaux", "International Conference on Development Economics (ICDE), Paris", "73rd AFSE Congress, Paris", "AFEDEV-APAD day, Paris"], "2023": ["ICDE, Paris", "Nordic Conference on Development Economics (NCDE), Gothenburg", "71st AFSE Congress, Paris", "Applied Microeconomics Days (JMA), Strasbourg", "Development seminar, Bordeaux", "ERUDITE seminar, Créteil"], "2022": ["44th French Health Economists Days (JESF), Lille", "Study day “Mourir en contexte migratoire”, Paris", "ICDE, Clermont-Ferrand", "70th AFSE Congress, Dijon", "38th Applied Microeconomics Days (JMA), Rennes"], "2021": ["Workshop “Death & Migration: Perspectives from the post-Soviet space”, online", "ICDE, online", "69th AFSE Congress, online", "37th Applied Microeconomics Days (JMA), online", "Workshop “Women on the Move”, DIW Berlin, online"], "2020": ["ERUDITE seminar, Créteil"], "2019": ["ERUDITE seminar, Créteil", "Seminar “Mort(s) en migration”, Nanterre"], "2018": ["Doctoral days in development economics, Casablanca", "15th TEPP conference on policy evaluation, Créteil", "6th DIAL-GREThA development workshop, Paris", "35th Applied Microeconomics Days (JMA), Bordeaux", "67th AFSE Congress, Paris", "Seminar, Laboratoire d’Économie d’Orléans", "AFD and IIEP-UNESCO education research seminar, Paris"], "2017": ["LEGOS internal seminar, Paris", "4th DIAL Development Conference, Paris", "Development Economics and Policy Conference, Göttingen", "DIAL internal seminar, Paris"], "2016": ["International Development Economics Conference, Clermont-Ferrand", "NCDE, Oslo", "33rd Applied Microeconomics Days (JMA), Besançon", "DIAL internal seminar, Paris"], "2015": ["3rd DIAL Development Conference, Paris", "NCDE, Copenhagen", "8th RGS Doctoral Conference in Economics, Duisburg-Essen", "Dauphine doctoral day in economics, Paris"]};
$('talksall').innerHTML=Object.keys(talks).sort((a,b)=>b-a).map(y=>`<div class="ty"><b>${y}</b><ul>${talks[y].map(t=>`<li>${t}</li>`).join('')}</ul></div>`).join('');
}
