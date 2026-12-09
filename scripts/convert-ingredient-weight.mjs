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
                //Convert To Gram 
                if (userUnitTo === "gram") {
                    function convertToGram() {
                        console.log("Gram");
                        if (userUnitFrom == "us_cup") {
                            console.log("Cup");
                            let calculatedValue = grams_per_us_cup * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Tablespoon");
                            let calculatedValue = grams_per_us_tbsp * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = grams_per_us_tsp * userAmount;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliter");
                            let calculatedValue = grams_per_ml * userAmount;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = grams_per_ml * userAmount * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilogram");
                            let calculatedValue = userAmount * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * ounceToGrams;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams * 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} gram(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToGram();
                }
                // Convert To Cup
                else if (userUnitTo === "us_cup") {
                    function convertToCups() {
                        console.log("Convert to Cups");
                        if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_cup;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_cup * 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoons");
                            let calculatedValue = userAmount / 48;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = userAmount / 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / cuptoMilliliter;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount * cuptoMilliliter / 1000;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount / oz_per_us_cup;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount / oz_per_us_cup * 16;
                            console.log("Calculated Amount: ", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} cup(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            let calculatedValue = userAmount;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToCups();
                }
                // Convert To TBSP
                else if (userUnitTo == "us_tablespoon") {
                    console.log("Convert to Tablespoons");
                    function convertToTbsp() {
                        if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cups");
                            let calculatedValue = userAmount * 16;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoons");
                            let calculatedValue = userAmount * 3;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_tbsp;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_tbsp * 1000;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounce");
                            let calculatedValue = userAmount * ounceToGrams / grams_per_us_tbsp;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams / grams_per_us_tbsp * 16;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliter");
                            let calculatedValue = userAmount / grams_per_us_tbsp * grams_per_ml;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;

                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount / grams_per_us_tbsp * grams_per_ml * 1000;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} tablespoon(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            let calculatedValue = userAmount;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ${submittedInfo.get("selectIngredientUnit")} of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} ${submittedInfo.get("convertIngredientUnit")}</p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToTbsp();

                }
                // Convert to Tsp
                else if (userUnitTo == "us_teaspoon") {
                    function convertToTsp() {
                        console.log("Convert To Teaspoon");
                        if (userUnitFrom == "us_teaspoon") {
                            let calculatedValue = userAmount;
                            console.log(calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoons");
                            let calculatedValue = userAmount * 3;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cups");
                            let calculatedValue = userAmount * 48;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * 48 / oz_per_us_cup;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * 48 / oz_per_us_cup * 16;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_us_tsp;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_us_tsp * 1000;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / grams_per_us_tsp * grams_per_ml;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount / grams_per_us_tsp * grams_per_ml * 1000;
                            console.log(calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} teaspoon(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToTsp();
                }
                // Convert to Kg
                else if (userUnitTo == "kilogram") {
                    function convertToKg() {
                        console.log("Convert To Kilograms");
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = grams_per_us_tsp * userAmount / 1000;
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) }</p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = grams_per_us_tbsp * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = grams_per_us_cup * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount * ounceToGrams / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * ounceToGrams * 16 / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / 1000;
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = grams_per_ml * userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = grams_per_ml * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} kilogram(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToKg();
                }
                // Convert to Ounces
                else if (userUnitTo == "ounce") {
                    function convertToOunce() {
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = oz_per_us_cup / 48 * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = oz_per_us_cup / 16 * userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")}tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = userAmount * oz_per_us_cup;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount * 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / ounceToGrams;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / ounceToGrams * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s)</p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / ounceToGrams * grams_per_ml;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount / ounceToGrams * grams_per_ml * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} ounce(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToOunce();
                }
                // Convert to Pounds
                else if (userUnitTo == "pound") {
                    function convertToPound() {
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = oz_per_us_cup / 48 * userAmount / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = oz_per_us_cup / 16 * userAmount / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = oz_per_us_cup * userAmount / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} pound(s)</p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / ounceToGrams / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / ounceToGrams / 16 * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount * grams_per_ml / ounceToGrams / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s)</p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount * grams_per_ml / ounceToGrams / 16 * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} pound(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToPound();
                }
                // Convert to Milliliters
                else if (userUnitTo == "milliliter") {
                    function convertToMilliliter() {
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = userAmount / grams_per_ml * grams_per_us_tsp;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = userAmount / grams_per_ml * grams_per_us_tbsp;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = userAmount / grams_per_ml * grams_per_us_cup;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount / grams_per_ml * ounceToGrams;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount / grams_per_ml * ounceToGrams * 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_ml;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_ml * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} milliliter(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount * 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} milliliter(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToMilliliter();
                }
                // Convert to Liters
                else if (userUnitTo == "liter") {
                    function convertToLiter() {
                        if (userUnitFrom == "us_teaspoon") {
                            console.log("Convert From Teaspoon");
                            let calculatedValue = userAmount * cuptoMilliliter / 1000 / 48;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} teaspoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "us_tablespoon") {
                            console.log("Convert From Tablespoon");
                            let calculatedValue = userAmount * cuptoMilliliter / 1000 / 16;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} tablespoon(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "us_cup") {
                            console.log("Convert From Cup");
                            let calculatedValue = userAmount * cuptoMilliliter / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} cup(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "ounce") {
                            console.log("Convert From Ounces");
                            let calculatedValue = userAmount / grams_per_ml * ounceToGrams / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} ounce(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "pound") {
                            console.log("Convert From Pound");
                            let calculatedValue = userAmount / grams_per_ml * ounceToGrams * 16 / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} pound(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "gram") {
                            console.log("Convert From Grams");
                            let calculatedValue = userAmount / grams_per_ml / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} gram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "kilogram") {
                            console.log("Convert From Kilograms");
                            let calculatedValue = userAmount / grams_per_ml;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} kilogram(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "milliliter") {
                            console.log("Convert From Milliliters");
                            let calculatedValue = userAmount / 1000;
                            console.log("Calculated Value:", calculatedValue);
                            let roundedValue = Math.round(calculatedValue * 1000) / 1000;
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} milliliter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${roundedValue} liter(s) </p>`;
                        } else if (userUnitFrom == "liter") {
                            console.log("Convert From Liter");
                            let calculatedValue = userAmount;
                            console.log("Calculated Value:", calculatedValue);
                            document.querySelector("#submittedInfo").innerHTML = `
                        <p>${submittedInfo.get("ingredientAmount")} liter(s) of ${submittedInfo.get("selectIngredientName")} is: 
                        <br> ${calculatedValue} liter(s) </p>`;
                        } else {
                            console.log("Invalid Entry");
                        }
                    }
                    convertToLiter();
                } else {
                    console.log("Invalid Entry");
                }
            }
        });
    }
}

convertIngredientUnit();