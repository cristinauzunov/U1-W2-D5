/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
const pets = ['dog', 'cat', 'hamster', 'redfish']

for(let i=0; i <pets.length; i++) {
    console.log(pets[i])
}

/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
pets.sort()
console.log(pets)

/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
const reversedPets=[]

for(let i =pets.length -1; i>= 0; i--){
    reversedPets.push(pets[i])
}
console.log(reversedPets)
/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/
const firstPets = pets.shift()
pets.push(firstPets)

console.log(pets)


/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
const cars = [
  {
    brand: 'Ford',
    model: 'Fiesta',
    color: 'red',
    trims: ['titanium', 'st', 'active'],
  },
  {
    brand: 'Peugeot',
    model: '208',
    color: 'blue',
    trims: ['allure', 'GT'],
  },
  {
    brand: 'Volkswagen',
    model: 'Polo',
    color: 'black',
    trims: ['life', 'style', 'r-line'],
  },
]
 cars.forEach(car => {
    car.licensePlate ="adsa34"
 })
 console.log(cars)
/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
cars.push({
    brand: 'Toyota',
    model: 'Yaris',
    color: 'Grey',
    trims: ['active', 'style']
})
for(let i= 0; i<cars.length; i++){
    cars[i].trims.pop()
}
console.log(cars)

/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/
const justTrims = []
 for(let i= 0; i<cars.length; i++){
    justTrims.push(cars[i].trims[0])
 }
 console.log(justTrims)

/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/
for(let i = 0 ; i < cars.length; i++)
    if(cars[i].color[0] === 'b'){
        console.log('Fizz')
    } else {
        console.log('Buzz')
    }

/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/
const numericArray = [
  6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105,
]

let i = 0
while(numericArray[i] !==32){
    console.log(numericArray[i])
    i++
}
console.log(numericArray[i])

/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
const charactersArray = ['g', 'n', 'u', 'z', 'd']
const position = []

for(let i = 0; i < charactersArray.length; i++){
    const char = charactersArray[i]
    
    switch (char) {
        case 'a': position.push(1); break;
        case 'b': position.push(2); break;
        case 'c': position.push(3); break;
        case 'd': position.push(4); break;
        case 'e': position.push(5); break;
        case 'f': position.push(6); break;
        case 'g': position.push(7); break;
        case 'h': position.push(8); break;
        case 'i': position.push(9); break;
        case 'j': position.push(10); break;
        case 'k': position.push(11); break;
        case 'l': position.push(12); break;
        case 'm': position.push(13); break;
        case 'n': position.push(14); break;
        case 'o': position.push(15); break;
        case 'p': position.push(16); break;
        case 'q': position.push(17); break;
        case 'r': position.push(18); break;
        case 's': position.push(19); break;
        case 't': position.push(20); break;
        case 'u': position.push(21); break;
        case 'v': position.push(22); break;
        case 'w': position.push(23); break;
        case 'x': position.push(24); break;
        case 'y': position.push(25); break;
        case 'z': position.push(26); break;
    }
}
console.log(position)

//tante cose le ho dovute ricercare su intenret o appunti perche senza un aiuto non riesco proprio a cominciare più per il fatto che non riesco a compendere ciò che mi chiede la frase 
//tante volte e piu difficile capire quella che l'esercizio di per se.
//spero vivamente che tutte queste cose diventino più spontanee e che entrino in testa 
//ho compreso gli esercizi che ho fatto ma so già che da domani non ricorderò più nulla, classico!!!!!!

