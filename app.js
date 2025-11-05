// const numberofSeries = +prompt("Nechta kino kordingiz?");

// const seriesDB = {     
//   count: numberofSeries,     
//   series: {},     
//   actors: {},     
//   genres: [],     
//   privat: false 
// };  

// const a = prompt("Oxirgi ko'rgan kinoingiz nomi"); 
// const b = prompt("Necha baxo berasiz?");  

// const c = prompt("Yana bir oxirgi ko'rgan kinongiz nima?"); 
// const d = prompt("Nechi baxo berasiz unga?");  

// seriesDB.series[a] = b; 
// seriesDB.series[a2] = b2;  

// seriesDB.actors["actor1"] = prompt("Sevimli aktyoringiz kim?"); 
// seriesDB.actors["actor2"] = prompt("Yana bir sevimli aktyoringiz kim?");  

// seriesDB.genres[1] = prompt("Sevimli janringiz nima?"); 
// seriesDB.genres[2] = prompt("Yana bir sevimli janringiz nima?");

// console.log(seriesDB);


// Shartli operatorlar

// if - agarda
// else if - aks holda
// else - yokida

// if (sharti){
    //   qiymati
// }

// svetafor green go
// svetafor yellow ready
// svetafor red stop

// const trafficLight = 'green'

// if (trafficLight == 'red'){
//     console.log('Stop');
// } else if (trafficLight == 'yellow'){
//     console.log(Ready);
// } else if (trafficLight == 'red'){
//     console.log('Goooo');
// }

const age = +prompt(" Kirishdan oldin yoshingizni ayting?");
if (age <= 12) {
  console.log("Sizga kirish tekin");
} else if (age >= 13 == age < 18) {
  console.log("Sizga kirish 10000 so'm");
}else if (age <= 19){
    console.log("Sizga kirish 20000 so'm");   
}else if (age <= 66){
    console.log("Sizga kirish tekin");
}