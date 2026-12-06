const URLConvert = "https://exactcup.github.io/api/v1/";

const getResults = window.location.search;
console.log(getResults);
const submittedInfo = new URLSearchParams(getResults);
console.log(submittedInfo);

const userUnitFrom = submittedInfo.get("selectIngredientUnit");
console.log("User Unit From", userUnitFrom);
const userUnitTo = submittedInfo.get("convertIngredientUnit");
console.log("User Unit To", userUnitTo);
const userIngredient = submittedInfo.get("selectIngredientName");
console.log("User Ingredient", userIngredient);
const userAmount = submittedInfo.get("ingredientAmount");
console.log(userAmount);

const ounceToGrams = 28.35;
const cuptoMilliliter = 236.6;

async function convertIngredientUnit() {
    const response = await fetch(`${URLConvert}ingredients.json`, {
        method: "GET"
    });
    if (response.ok) {
        const data = await response.json();
        console.log(data);
        data.ingredients.forEach(ingredient => {
            if (ingredient.name == userIngredient) {
                console.log("User Ingredient For Each Function:", userIngredient);
                const grams_per_us_cup = ingredient.grams_per_us_cup;
                const grams_per_us_tbsp = ingredient.grams_per_us_tablespoon;
                const grams_per_us_tsp = ingredient.grams_per_us_teaspoon;
                const grams_per_ml = ingredient.grams_per_ml;
                const oz_per_us_cup = ingredient.ounces_per_us_cup;
                if (userUnitTo === "gram") {
                    function convertToGram() {
                        console.log("Gram");
                        if (userUnitFrom == "us_cup") {
                            console.log("Cup");
                            let calculatedValue = grams_per_us_cup * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Tablespoon");
                            let calculatedValue = grams_per_us_tbsp * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = grams_per_us_tsp * userAmount;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliter");
                            let calculatedValue = grams_per_ml * userAmount;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = grams_per_ml * userAmount * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilogram");
                            let calculatedValue = userAmount * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * ounceToGrams;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams / 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`
                        }
                    }
                    convertToGram();
                } else if (userUnitTo === "us_cup") {
                    function convertToCups() {
                        console.log("Convert to Cups");
                        if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_cup;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_cup * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoons");
                            let calculatedValue = userAmount / 48;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = userAmount / 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / cuptoMilliliter;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount * cuptoMilliliter / 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount / oz_per_us_cup;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount / oz_per_us_cup * 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "gram") {
                            let calculatedValue = userAmount;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToCups();
                } else if (userUnitTo == "us_tablespoon") {
                    console.log("Convert to Tablespoons");
                    function convertToTbsp() {
                        if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cups");
                            let calculatedValue = userAmount / 16;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoons");
                            let calculatedValue = userAmount * 3;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_tbsp;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_tbsp * 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounce");
                            let calculatedValue = userAmount * ounceToGrams / grams_per_us_tbsp;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams / grams_per_us_tbsp * 16;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliter");
                            let calculatedValue = userAmount / grams_per_us_tbsp * grams_per_ml;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;

                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount / grams_per_us_tbsp * grams_per_ml * 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            let calculatedValue = userAmount;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        }
                    }
                    convertToTbsp();

                } else if (userUnitTo == "us_teaspoon") {
                    function convertToTsp() {
                        console.log("Convert To Teaspoon");
                        if (userUnitFrom == "us_teaspoon") {
                            let calculatedValue = userAmount;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoons");
                            let calculatedValue = userAmount * 3;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cups");
                            let calculatedValue = userAmount * 48;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * 48 / oz_per_us_cup;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * 48 / oz_per_us_cup * 16;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_tsp;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_tsp * 1000;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / grams_per_us_tsp * grams_per_ml;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount / grams_per_us_tsp * grams_per_ml * 1000;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToTsp();
                } else if (userUnitTo == "kilogram") {
                    function convertToKg() {
                        console.log("Convert To Kilograms");
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = grams_per_us_tsp * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = grams_per_us_tbsp * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = grams_per_us_cup * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * ounceToGrams / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams * 16 / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.fixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = grams_per_ml * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = grams_per_ml * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>Ingredient: ${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue.toFixed(2)} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToKg();
                }
            }
        });
    }
}


/*      if (userUnitFrom =="us_teaspoon"){
            console.log("Convert From Teaspoon");
        } else if (userUnitFrom =="us_tablespoon"){
            console.log("Convert From Tablespoon")
        } else if (userUnitFrom =="us_cup"){
            console.log("Convert From Cup");
        } else if (userUnitFrom == "ounce") {
            console.log("Convert From Ounces");
        } else if (userUnitFrom == "pound") {
            console.log("Convert From Pound");
        } else if (userUnitFrom == "gram") {
            console.log("Convert From Grams");
        } else if (userUnitFrom == "kilogram") {
           console.log("Convert From Kilograms");
        } else if (userUnitFrom == "milliliter") {
            console.log("Convert From Milliliters");
        } else if (userUnitFrom == "liter") {
            console.log("Convert From Liter");
        } else {
            console.log("Invalid Entry");
        } */

// grams
// tsp
// tbsp
//kilograms
// liters
// milliliter
//ounce
//pound



convertIngredientUnit();
