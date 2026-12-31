/*Maak een bestand theme.js */ 
hour=new Date().getHours();
if (hour<9){
document.body.style.backgroundColor= 'black'; document.body.style.color = '#98FF98';}
if ((hour<17) && (hour>=9)){
document.body.style.backgroundColor= 'white'; document.body.style.color = '#000000';}