// Esercizio svolto con la condizione if
 let v = 25;

 if (v < 18) {
     console.log(`insufficiente`);
 } else if (v >= 18 && v < 21) {
     console.log(`sufficiente`);  
 } else if (v >= 21 && v < 24) {
     console.log(`buono`);
 } else if (v >= 24 && v < 27) {
     console.log(`distinto`);
 } else if (v >= 27 && v <= 29) {
     console.log(`ottimo`);
 } else if (v == 30) {
     console.log(`eccellente`);
 }


// Esercizio svolto con la condizione switch
// Inizializzazione nuova variabile
let voto = 26 ;

switch (true) {
    case (voto < 18) :  
        console.log(`insufficiente`);
        break;
    case (voto >= 18 && voto < 24) :  
        console.log(`sufficiente`);
        break;
    case (voto >= 24 && voto < 27) :  
        console.log(`buono`);
        break; 
    case (voto >= 27 && voto <= 29) :  
        console.log(`ottimo`);
        break;
    case (voto == 30) :  
        console.log(`eccellente`);
        break;    

    default:
        console.log(`nessun voto`);
        break;
}