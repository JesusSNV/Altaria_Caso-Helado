// EFECTO DE NIEVE
(function createSnow(){
const layer=document.getElementById('snow');

for(let i=0;i<50;i++){
const f=document.createElement('div');
f.className='flake';

const size=Math.random()*3+1;

f.style.cssText=`
width:${size}px;
height:${size}px;
left:${Math.random()*100}%;
opacity:${Math.random()*0.6+0.2};
animation-duration:${Math.random()*12+8}s;
animation-delay:${Math.random()*10}s;
`;

layer.appendChild(f);
}
})();

// HISTORIAS
const STORIES=[
{
title: "La Sombra de la Gruta", 
culprit: "Beartic", 
location: "Gruta Glacial", 
weapon: "Colmillo Hielo", 
intro: "Altaria fue encontrada inconsciente en los tuneles helados cerca del lago subterraneo. Las marcas de garras sobre el hielo apuntan a una criatura de gran envergadura.", 
clues: [ 
"Un rastro de marcas profundas en el hielo conduce hacia la Gruta Glacial. El ancho sugiere garras enormes.", 
"Se encontro pelo blanco grueso atrapado entre las estalactitas. Es consistente con un oso de hielo.", 
"Un testigo vio una silueta enorme salir de la gruta antes del amanecer. Olian a frio intenso." 
], 
narrative: "Beartic, impulsado por el instinto territorial, ataco a Altaria con Colmillo Hielo dentro de la Gruta Glacial. Las estalactitas amplificaron la fuerza del golpe. Altaria no tuvo tiempo de reaccionar."
},

{
title: "La Ventisca de la Cumbre", 
culprit: "Froslass", 
location: "Cumbre Nevada", 
weapon: "Ventisca", 
intro: "Altaria fue hallada congelada parcialmente en la cima de la montana. No habia huellas a su alrededor, como si el atacante hubiera desaparecido en el aire.", 
clues: [ 
"Cristales de hielo con patrones perfectamente geometricos rodean el lugar. Eso no ocurre naturalmente.", 
"Un pastor de Mareep dice haber visto una figura fantasmal flotando cerca de la cumbre esa noche.", 
"La capa de hielo sobre Altaria muestra capas concentricas. Solo Ventisca genera ese patron de congelamiento." 
], 
narrative: "Froslass surgio desde las nubes sobre la Cumbre Nevada y envolvio a Altaria con una Ventisca cerrada. Su naturaleza fantasmal le permitio desaparecer sin dejar huellas. Solo los cristales geometricos la delataron."
},

{
title: "El Silencio del Bosque", 
culprit: "Weavile", 
location: "Bosque Congelado", 
weapon: "Cuchillada", 
intro: "Altaria fue encontrada entre los arboles petrificados por la escarcha. Las heridas son limpias y precisas, casi quirurgicas.", 
clues: [ 
"Ramas cortadas con precision extrema a lo largo del sendero del bosque. No hay fuerza bruta, sino velocidad.", 
"Se hallaron plumas de Altaria dispersas en un radio amplio. El atacante se movio muy rapido alrededor de ella.", 
"Huellas de patas afiladas, cuatro dedos, sobre la nieve compactada. Pertenecen a un Pokemon esbelto y rapido." 
], 
narrative: "Weavile embosco a Altaria entre los arboles del Bosque Congelado. Con movimientos imposiblemente veloces, lanzo multiples Cuchilladas antes de que Altaria pudiera alzar el vuelo. La oscuridad del bosque fue el escenario perfecto."
},

{
title: "El Naufragio del Lago", 
culprit: "Cloyster", 
location: "Lago Helado", 
weapon: "Lanzadera", 
intro: "Altaria cayo inconsciente sobre la superficie congelada del lago. El hielo tiene marcas de impacto desde abajo, como si algo hubiera emergido violentamente.", 
clues: [ 
"El hielo del lago esta perforado desde el interior. Algo golpeo desde las profundidades con gran fuerza.", 
"Se encontraron fragmentos de concha nacar cerca de los agujeros. Pertenecen a un Pokemon bivalvo.", 
"Altaria tenia incrustadas pequenas astillas de hielo comprimido en sus plumas. Solo Lanzadera genera ese tipo de proyectil." 
], 
narrative: "Cloyster acecho bajo la superficie del Lago Helado. Cuando Altaria descendio a beber agua, lanzo una Lanzadera que rompio el hielo y la golpeo de lleno. El ataque surgio antes de que pudiera detectarlo."
},

{
title: "La Traicion del Faro", 
culprit: "Jynx", 
location: "Faro Abandonado", 
weapon: "Psiquico", 
intro: "Altaria fue encontrada en el interior del viejo faro, con la mirada perdida y sin poder volar. No hay dano fisico visible. Solo desorientacion profunda.", 
clues: [ 
"Altaria murmura palabras sin sentido. Sus sintomas son identicos a los de un ataque mental poderoso.", 
"En el faro hay restos de una hoguera reciente y cabellos rubios largos. Una figura humanoide estuvo aqui.", 
"Un Snorunt cercano describe haber escuchado una melodia extrana proveniente del faro esa noche. Le produjo mareos." 
], 
narrative: "Jynx atrajo a Altaria al Faro Abandonado con su melodia hipnotica. Una vez dentro, desato un ataque Psiquico que desestructuro la mente de Altaria sin dejar marcas visibles. El crimen perfecto, casi."
}
];

// LISTAS PRINCIPALES
const ALL_SUSPECTS=[
"Beartic",
"Froslass",
"Weavile",
"Cloyster",
"Jynx"
];

const ALL_LOCATIONS=[
"Gruta Glacial",
"Cumbre Nevada",
"Bosque Congelado",
"Lago Helado",
"Faro Abandonado"
];

const ALL_WEAPONS=[
"Colmillo Hielo",
"Ventisca",
"Cuchillada",
"Lanzadera",
"Psiquico"
];

// IMÁGENES
const POKEMON_IMAGES={
Beartic:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/614.png",
Froslass:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/478.png",
Weavile:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
Cloyster:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/91.png",
Jynx:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/124.png"
};

// ESTADO DEL JUEGO
let gameState={
story:null,
investigationsLeft:3,
cluesRevealed:0,

shuffledSuspects:[],
shuffledLocations:[],
shuffledWeapons:[],

eliminated:{
suspects:[],
locations:[],
weapons:[]
},

over:false
};

// NUEVA PARTIDA
function newGame(){
const idx=Math.floor(Math.random()*STORIES.length);
const story=STORIES[idx];

gameState={
story,
investigationsLeft:3,
cluesRevealed:0,

shuffledSuspects:shuffleArray([...ALL_SUSPECTS]),
shuffledLocations:shuffleArray([...ALL_LOCATIONS]),
shuffledWeapons:shuffleArray([...ALL_WEAPONS]),

eliminated:{
suspects:[],
locations:[],
weapons:[]
},

over:false
};

document.getElementById('story-intro').textContent=story.intro;
document.getElementById('stat-status').textContent='Abierto';
document.getElementById('stat-inv').textContent='3';
document.getElementById('clues-list').innerHTML='';
document.getElementById('btn-investigate').disabled=false;

document.getElementById('result-panel').classList.remove(
'show',
'success',
'failure'
);

renderCards();
populateSelects();
}

// MEZCLAR
function shuffleArray(array){
for(let i=array.length-1;i>0;i--){
const j=Math.floor(Math.random()*(i+1));
[array[i],array[j]]=[array[j],array[i]];
}
return array;
}

// RENDER TARJETAS
function renderCards(){
renderGrid('suspects-grid',gameState.shuffledSuspects,'suspects');
renderGrid('locations-grid',gameState.shuffledLocations,'locations');
renderGrid('weapons-grid',gameState.shuffledWeapons,'weapons');
}

function renderGrid(gridId,items,category){
const grid=document.getElementById(gridId);

grid.innerHTML='';

items.forEach(item=>{
const card=document.createElement('div');

card.className='clue-card'+(
gameState.eliminated[category].includes(item)
?' eliminated'
:''
);

if(category==='suspects'){
card.innerHTML=`
<img class="card-image" src="${POKEMON_IMAGES[item]}" alt="${item}">
<div class="card-name">${item}</div>
`;
}else{
card.innerHTML=`
<div class="card-name">${item}</div>
`;
}

card.addEventListener('click',()=>toggleEliminate(category,item));

grid.appendChild(card);
});
}

// ELIMINAR TARJETAS
function toggleEliminate(category,item){
if(gameState.over)return;

const list=gameState.eliminated[category];
const i=list.indexOf(item);

if(i===-1){
list.push(item);
}else{
list.splice(i,1);
}

renderCards();
}

// INVESTIGAR
function investigate(){
if(gameState.over||gameState.investigationsLeft<=0)return;

const {story}=gameState;

const clue=story.clues[gameState.cluesRevealed]||null;

if(!clue)return;

gameState.cluesRevealed++;
gameState.investigationsLeft--;

document.getElementById('stat-inv').textContent=
gameState.investigationsLeft;

const list=document.getElementById('clues-list');

const entry=document.createElement('div');

entry.className='clue-entry';

entry.innerHTML=`
<span class="clue-num">
Pista ${gameState.cluesRevealed}
</span>
${clue}
`;

list.appendChild(entry);

if(gameState.investigationsLeft<=0){
document.getElementById('btn-investigate').disabled=true;

document.getElementById('stat-status').textContent=
'Listo para acusar';
}
}

// SELECTS
function populateSelects(){
fillSelect('acc-suspect',ALL_SUSPECTS);
fillSelect('acc-location',ALL_LOCATIONS);
fillSelect('acc-weapon',ALL_WEAPONS);
}

function fillSelect(id,items){
const sel=document.getElementById(id);

sel.innerHTML=items
.map(i=>`<option value="${i}">${i}</option>`)
.join('');
}

// MODAL
function openAccuse(){
if(!gameState.story)return;

document
.getElementById('modal-overlay')
.classList.add('open');
}

function closeAccuse(){
document
.getElementById('modal-overlay')
.classList.remove('open');
}

// ACUSACIÓN
function confirmAccuse(){
const suspect=document.getElementById('acc-suspect').value;
const location=document.getElementById('acc-location').value;
const weapon=document.getElementById('acc-weapon').value;

closeAccuse();

resolveCase(suspect,location,weapon);
}

// RESOLVER CASO
function resolveCase(suspect,location,weapon){
const {story}=gameState;

gameState.over=true;

document.getElementById('btn-investigate').disabled=true;

const correct=
suspect===story.culprit &&
location===story.location &&
weapon===story.weapon;

const panel=document.getElementById('result-panel');

panel.classList.add(
'show',
correct?'success':'failure'
);

document.getElementById('result-title').textContent=
correct
?'Caso resuelto. Excelente detective.'
:'Acusacion incorrecta. El culpable escapa.';

document.getElementById('result-narrative').innerHTML=
correct
?`
<p>${story.narrative}</p>

<br>

<p>
<strong>Culpable:</strong> ${story.culprit}
<br>
<strong>Lugar:</strong> ${story.location}
<br>
<strong>Movimiento:</strong> ${story.weapon}
</p>
`
:`
<p>
Tu acusacion apuntaba a
<em>${suspect}</em>
en
<em>${location}</em>
usando
<em>${weapon}</em>.
</p>

<p style="margin-top:1rem;">
La verdad permanece oculta... por ahora.
</p>
`;

document.getElementById('stat-status').textContent=
correct?'Resuelto':'Fallido';
}