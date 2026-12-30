// variable -> var, let, const
// let , const


/* let crName1
crName1 = "wasi";
let crName2 = "nahiyan";

console.log("Cr1:", crName1, "\nCR2:", crName2) // <= print 1

crName1 ="meharab"
crName2 ="Rifat"

console.log("Cr1:", crName1, "\nCR2:", crName2) // <= print 2  */



//  const stdRoll = 123456

// stdRoll = 789456 

// console.log("Roll", stdRoll)


// const stdList = [
//     {
//         id: 123,
//         name: "abc"
//     },
//     {
//         id: 543,
//         name: "cbc"
//     },
//     {
//         id: 423,
//         name: "ebc"
//     },
//     {
//         id: 5823,
//         name: "Wbc"
//     },
// ]
// console.log(stdList)
// for loop
// for (let i =const projectsSection = document.getElementById("projects")
// projectsSection.style.background = "seagreen" 0; i < stdList.length; i++){
//     console.log(stdList[i])
// }

// // while
// let i = 0;
// while (i < stdList.length) {
//     console.log(stdList[i])
//     i++
// } 

// 

const projectCards = document.getElementById("projectCards")


function getAllFood() {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then(res => res.json())
        .then(data => { 
            data.meals.map(meal => {
                let card = document.createElement("div");
                card.classList = "card bg-base-100 border border-base-200 overflow-hidden rounded-2xl hover:shadow-lg transition-shadow"
                card.innerHTML = ` 
                <figure class="bg-base-300 h-48 flex items-center justify-center">
                    <img src=${meal.strMealThumb} >
                </figure>
                <div class="card-body p-6">
                    <h3 class="card-title">${meal.strMeal}</h3>
                    <p class="text-sm text-base-content/70">${meal.strInstructions.slice(0, 100)}</p>
                    <div class="card-actions justify-start gap-1 mt-4">
                        <span class="badge badge-sm badge-ghost">${meal.strIngredient1}</span>
                        <span class="badge badge-sm badge-ghost">${meal.strIngredient2}</span>
                        <span class="badge badge-sm badge-ghost">${meal.strIngredient3}</span>
                    </div>
                </div>  
            `;
            
            projectCards.appendChild(card)
            })
        })
}

getAllFood()

// function getAllFood() {
//     fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
//         .then(res => res.json())
//         .then(data => {
//             data.drinks.map(drink => {
//                 let card = document.createElement("div");
//                 card.classList = "card bg-base-100 border border-base-200 overflow-hidden rounded-2xl hover:shadow-lg transition-shadow"
//                 card.innerHTML = `
//                 <figure class="bg-base-300 h-48 flex items-center justify-center">
//                     <img src=${drink.strDrinkThumb} >
//                 </figure>
//                 <div class="card-body p-6">
//                     <h3 class="card-title">${drink.strGlass}</h3>
//                     <p class="text-sm text-base-content/70">${drink.strInstructions.slice(0,100)}</p>
//                     <div class="card-actions justify-start gap-1 mt-4">
//                         <span class="badge badge-sm badge-ghost">${drink.strIngredient1}</span>
//                         <span class="badge badge-sm badge-ghost">${drink.strIngredient2}</span>
//                         <span class="badge badge-sm badge-ghost">${drink.strIngredient3}</span>
//                     </div>
//                 </div>
//             `;
//                 projectCards.appendChild(card)
//             })
//         })
// }

// getAllFood()/

