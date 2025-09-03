const datos={
  a:["Amor","Amigo","Avión"], b:["Barco","Baño","Bebida"], c:["Casa","Carro","Cielo"],
  d:["Dado","Delfín","Dulce"], e:["Elefante","Estrella","Escuela"], f:["Flor","Fuego","Faro"],
  g:["Gato","Guitarra","Globo"], h:["Helado","Hospital","Hogar"], i:["Isla","Iglesia","Invierno"],
  j:["Juego","Jirafa","Jamón"], k:["Kiwi","Kilo","Kayak"], l:["Luna","Libro","Lapicero"],
  m:["Manzana","Mesa","Montaña"], n:["Nube","Nido","Niño"], o:["Oso","Ojo","Oro"],
  p:["Perro","Piedra","Puerta"], q:["Queso","Quinto","Quimera"], r:["Río","Ratón","Rosa"],
  s:["Sol","Silla","Sombrero"], t:["Tigre","Toro","Tren"], u:["Uva","Universo","Útil"],
  v:["Vaca","Viento","Volcán"], w:["Whisky","Wafle","Wifi"], x:["Xilófono","Xenón","Xilografía"],
  y:["Yate","Yogur","Yema"], z:["Zorro","Zapato","Zanahoria"]
};

const inp=document.getElementById("busqueda"), sug=document.getElementById("sugerencias");

inp.addEventListener("input",()=>{
  const val=inp.value.toLowerCase(), lista=[];
  if(val){
    for(const arr of Object.values(datos)){
      lista.push(...arr.filter(w=>w.toLowerCase().startsWith(val)));
    }
  }
  sug.innerHTML="";
  if(lista.length){
    lista.forEach(w=>{
      const d=document.createElement("div");
      d.textContent=w;
      d.onclick=()=>{inp.value=w;sug.style.display="none"};
      sug.appendChild(d);
    });
    sug.style.display="block";
  }else sug.style.display="none";
});
