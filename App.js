import React, { useState } from "react";

const prioridades = ["A","B","C"];
const estagios = [0,1,2,3,4];

const matriz = {
A0:"alto",A1:"alto",A2:"alto",A3:"alto",A4:"alto",
B0:"médio",B1:"médio",B2:"médio",B3:"alto",B4:"alto",
C0:"baixo",C1:"baixo",C2:"médio",C3:"médio",C4:"médio",
};

const corEsforco = {
baixo:"bg-green-100",
médio:"bg-yellow-100",
alto:"bg-orange-200"
};

const foco = {
0:"Gerar abertura e legitimidade inicial",
1:"Aprofundar entendimento e criar vínculo",
2:"Transformar relação em agenda concreta",
3:"Consolidar parceria com consistência",
4:"Sustentar influência e cocriação"
};

export default function App(){
const [celula,setCelula]=useState(null);

return(
<div style={{padding:20,fontFamily:"Arial"}}>
<h1>Manual de Relacionamento</h1>

<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
<div></div>
{prioridades.map(p=><div key={p}><b>{p}</b></div>)}

{estagios.map(e=>(
<React.Fragment key={e}>
<div><b>{e}</b></div>
{prioridades.map(p=>{
const key=p+e;
return(
<div key={key} onClick={()=>setCelula(key)} style={{border:"1px solid #ccc",padding:10,cursor:"pointer"}}>
<b>{key}</b><br/>{matriz[key]}
</div>
)
})}
</React.Fragment>
))}
</div>

{celula && (
<div style={{marginTop:20,border:"1px solid #ccc",padding:20}}>
<h2>{celula}</h2>
<p><b>Foco:</b> {foco[Number(celula[1])]}</p>
</div>
)}

</div>
);
}
