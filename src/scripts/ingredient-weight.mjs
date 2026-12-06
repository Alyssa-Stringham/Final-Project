//API 1: Convert Cups to Grams for Ingredients 
const URLConvert = "https://exactcup.github.io/api/v1/";
const BaseURL = "https://exactcup.github.io/"
const categoryURL = "https://exactcup.github.io/api/"
//const USDF_KEY = import.meta.env.VITE_USDA_DEMO_KEY_URL;

const ingredientList = document.querySelector("#ingredientList");
//apiFetchIngredient("flour");/*REMOVE AFTER TESTING */
export function selectIngredientCategory() {
    const flourButton = document.getElementById("flour");
    const sugarButton = document.getElementById("sugar");
    const dariyButton = document.getElementById("dairy");
    const bakingButton = document.getElementById("baking");
    const grainButton = document.getElementById("grain");

    flourButton.addEventListener("click", function () {
        let categoryName = "flour";
        apiFetchIngredient(categoryName);
        const header = document.querySelector("#categoryHeader");
        header.textContent = "Flour & Starches";
    });
    sugarButton.addEventListener("click", function () {
        let categoryName = "sugar";
        apiFetchIngredient(categoryName);
        const header = document.querySelector("#categoryHeader");
        header.textContent = "Sugar & Syrups";
        console.log(categoryName);
    });
    dariyButton.addEventListener("click", function () {
        let categoryName = "dairy";
        apiFetchIngredient(categoryName);
        const header = document.querySelector("#categoryHeader");
        header.textContent = "Dairy & Fats"
    });
    bakingButton.addEventListener("click", function () {
        let categoryName = "baking";
        apiFetchIngredient(categoryName);
        const header = document.querySelector("#categoryHeader");
        header.textContent = "Baking Ingredients";
    });
    grainButton.addEventListener("click", function () {
        let categoryName = "grain";
        apiFetchIngredient(categoryName);
        const header = document.querySelector("#categoryHeader");
        header.textContent = "Grain & Misc";
    });
}

async function apiFetch(number) {
    try {
        const response = await fetch(`${URLConvert}categories.json`, {
            method: "GET"
        });
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            console.log(data.categories[number].slugs);
            let categoryItems = data.categories[number].slugs;
            categoryItems.forEach(item => {
                console.log(item);
                let ingredientName = document.createElement("li");
                ingredientName.textContent = item;
                ingredientList.appendChild(ingredientName);

            })
        } else {
            throw Error(await response.text());
        }
    } catch (error) {
        console.log(error);
    }
}


async function apiFetchIngredient(categoryName) {
    try {
        const response = await fetch(`${URLConvert}ingredients.json`, {
            method: "GET"
        });
        if (response.ok) {
            const data = await response.json();
            //console.log(data);
            let ingredientItem = data.ingredients;
            // console.log(ingredientItem);
            createIngredientCard(data.ingredients.filter(ingredient => ingredient.category == categoryName));
        } else { throw Error(await response.text()); }
    } catch (error) {
        console.log(error);
    }
}

function createIngredientCard(filteredIngredients) {
    ingredientList.innerHTML = ``;
    filteredIngredients.forEach(ingredient => {
        //console.log(ingredient);
        let ingredientInfo = document.createElement('div');
        let ingredientName = document.createElement('h3');
        let ingredientGrams = document.createElement('p');
        let calculateInfo = document.createElement("form");

        ingredientName.textContent = ingredient.name;
        ingredientGrams.textContent = `Grams per US Cup: ${ingredient.grams_per_us_cup}`;
        //probably need to store user input in local storage, then call function or something
        //maybe do it in a module or something so page doesn't have to reload? 
        /*calculateInfo.innerHTML = `<h3>Test</h3><label for="amount">Enter Your Amount Here</label><input id="amount" name="amount" type="number">`
        let userAmount = document.querySelector("amount");
        if (userAmount = Number) {
            let newWeight = userAmount * ingredientGrams;
            let calculatedAmount = document.createElement("p");
            calculatedAmount.innerHTML = `${userAmount} of ${ingredientName} is ${newWeight} grams.`
        }*/
        ingredientInfo.appendChild(ingredientName);
        ingredientInfo.appendChild(ingredientGrams);
        //ingredientInfo.appendChild(calculateInfo);
        ingredientInfo.setAttribute("class", "ingredientItem");

        ingredientList.appendChild(ingredientInfo);
    })
}

/*From Google AI:
const data = {
    mainCatValue1:["subCatValue1", "subCatValue2", "subCarValue3"],
    mainCatValue2:["subCatValue1", "subCatValue2"]
};

const categorySelect = document.getElementById("category");
const subItemSelect = document.getElementById("sub);

categorySelect.addEventListener("change", function() {
    const selected = this.value;
    subItemSelect.innerHTML = '<option value="">Select Ingredient</option>;
    
    if (selected && data[selected]){
        subItemSelect.disabled=false;
        data[selected].forEach(item => {
            const option = document.createElement("option");
            option.value = item.toLowerCase();
            option.textContent = item;
            subItemSelect.appendChild(option);
    });
} else {
    subItemSelect.disabled = true;}
});
*/
async function apiFetchUserForm() {
    try {
        const response = await fetch(`${URLConvert}ingredients.json`, {
            method: "GET"
        });
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            let ingredientInfo = data.ingredients;
            //populate list of ingredients
            const userIngredient = document.querySelector("#selectIngredientName");
            ingredientInfo.forEach(ingredient => {
                const option = document.createElement("option");
                option.value = ingredient.name;
                option.textContent = ingredient.name;
                //console.log(option);
                userIngredient.appendChild(option);
            });

        } else { throw Error(await response.text()); }
    } catch (error) {
        console.log(error);
    }
}

apiFetchUserForm();

const testFoodNutritionList = {
    ingredients: [
        {
            "name": "Cake Flour",
            "number": "13336524"
        }, {
            "name": "Almond Flour",
            "number": "27793933"
        }
    ]
    /*        {
            "name": "Cake Flour",
            "number": "20084"
        }, {
            "name": "Self-Rising Flour",
            "number": "20082"
        }, {
            "name": "Almond Flour",
            "number": "100273"
        }, {
            "name": "Cornstarch",
            "number": "20027"
        }, {
            "name": "Granulated Sugar",
            "number": "19335"
        } */
}
const nutritionBaseURL = "https://api.nal.usda.gov/fdc/v1/";
function testNutritionAPISingle(nutritionList) {
    const testList = nutritionList.ingredients;
    testList.forEach(item => {
        const itemName = item.name;
        const itemNumber = item.number;
        console.log(`${itemName}: ${itemNumber}`);
        async function getNutritionData(number) {
            try {
                const response2 = await fetch(`${nutritionBaseURL}food/${number}?api_key=${USDF_KEY}`, {
                    method: "GET"
                });
                if (response2.ok) {
                    const data2 = await response2.json();
                    console.log(data2);
                } else {
                    throw (Error(await response2.text()));
                }
            } catch (error) {
                console.log(error);
            }
        }
        //getNutritionData(itemNumber);
    });
}
testNutritionAPISingle(testFoodNutritionList);
/*
    ("Brown Sugar (packed)", "19334"),
    ("Powdered Sugar", "19336"),
    ("Honey", "19296"),
    ("Heavy Cream", "1053"),
    ("Sour Cream", "1056"),
    ("Cream Cheese", "1017"),
    ("Coconut Oil", "4047"),
    ("Shredded Coconut", "12179"),
    ("Raisins", "9298"),
    ("Rolled Oats", "20038"),
    ("White Rice (uncooked)", "20444"),
    ("Quinoa (uncooked)", "20035"),
    ("Table Salt", "2047"),
    ("Molasses", "19304"),
    ("Dried Cranberries", "9079"),
    ("Sweetened Condensed Milk", "1095"),
    ("Hazelnuts (Whole)", "12120"),
    ("Cashews (Whole)", "12087"),
    ("Pine Nuts", "12147"),
    ("Walnuts (Chopped)", "12155"),
    ("Steel-Cut Oats", "100282"),
    ("Couscous (Dry)", "20028"),
    ("Bulgur (Dry)", "20012"),
    ("Pearl Barley (Dry)", "20005"),
    ("Vegetable Shortening", "4615"),
    ("Tahini", "12698"),
    ("Almond Butter", "12195"),
    ("Chia Seeds", "12006"),
    ("Ground Flaxseed", "12220"),
    ("Poppy Seeds", "2033"),
    ("Pecan Halves", "12142"),
    ("Whole Almonds", "12061"),
    ("Rye Flour", "100290"),
    ("Oat Flour", "100274"),
    ("Coconut Flour", "100293"),
    ("Semolina", "100270"),
    ("Pumpkin Puree", "100385")
] */

/*If Module for User Convert Amount...Maybe: (or maybein aside???)

Select the ingredient name
code to get information for ingredient
enter the ingredient amount
select the unit (input)
select the unit (output)
calculate the ingredient weight/ output */

function testCreateForm() {
    let newForm = document.createElement("form");
}

const FoodNutritionKeyList = [
    ("All-Purpose Flour", "9636098 OR 24474067"),
    ("Bread Flour", "9636688"),
    ("Cake Flour", "13336524"),
    ("Whole Wheat Flour", "9636543"),
    ("Self-Rising Flour", "unknown"),
    ("Almond Flour", "27793933"),
    ("Cornstarch", ""),
    ("Cocoa Powder", ""),
    ("Granulated Sugar", "8516455"),
    ("Brown Sugar (packed)", ""),
    ("Powdered Sugar", ""),
    ("Honey", ""),
    ("Maple Syrup", ""),
    ("Corn Syrup", ""),
    ("Butter", "9638246 oR UNSALTED 9635965"),
    ("Milk", "WHOLE 8516176, 2% 8515671 1% 8515103 NONFAT 8515468"),
    ("Heavy Cream", "28912345"),
    ("Sour Cream", "28912317"),
    ("Cream Cheese", "28912373"),
    ("Yogurt", "27793189 OR Greek 27793074 OR PLAIN NONFAT 33296668 OR GREEN NONFAT 2253774"),
    ("Vegetable Oil", "CANOLA OIL 8527444"),
    ("Olive Oil", "21114924 OR EXTRA VIRGIN 8529145"),
    ("Coconut Oil", "2254805"),
    ("Peanut Butter", "27795847 CREAMY"),
    ("Chocolate Chips", ""),
    ("Shredded Coconut", ""),
    ("Raisins", "35087858"),
    ("Chopped Nuts", ""),
    ("Rolled Oats", "28912727"),
    ("White Rice (uncooked)", "31222578"),
    ("Quinoa (uncooked)", "35266619"),
    ("Cornmeal", ""),
    ("Breadcrumbs (dry)", ""),
    ("Water", ""),
    ("Table Salt", "8515456"),
    ("Caster Sugar", ""),
    ("Coconut Sugar", ""),
    ("Molasses", ""),
    ("Golden Syrup", ""),
    ("Adave Nectar", ""),
    ("Pitted Dates (Chopped)", ""),
    ("Dried Cranberries", "35087678 OR"),
    ("Sweetened Condensed Milk", "35087373"),
    ("Evaporated Milk", ""),
    ("Buttermilk", "27793153  OR"),
    ("Ricotta Cheese", "8514598"),
    ("Mascarpone", ""),
    ("Cottage Cheese", "2248881"),
    ("Grated Parmesan", "27793111"),
    ("Shredded Cheddar", "2247768"),
    ("Shredded Mozzarella", "2251225"),
    ("Pumpkin Puree", ""),
    ("Applesauce", "28912249 OR"),
    ("Mashed Banana", "13336891 OR 13337382"),
    ("Rye Flour", "31222454"),
    ("Oat Flour", "27793955"),
    ("Coconut Flour", "31224590"),
    ("Semolina", ""),
    ("Tapicoa Flour", ""),
    ("Arrowroot Powder", ""),
    ("Pecan Halves", "28912495"),
    ("Whole Almonds", "28912571"),
    ("Sesame Seeds", ""),
    ("Chia Seeds", "34493799"),
    ("Ground Flaxseed", "27795793"),
    ("Poppy Seeds", ""),
    ("Panko Breadcrumbs", ""),
    ("Steel-Cut Oats", "28912702"),
    ("Couscous (Dry)", ""),
    ("Bulgur (Dry)", "34493859"),
    ("Pearl Barley (Dry)", ""),
    ("Vegetable Shortening", ""),
    ("Tahini", ""),
    ("Almond Butter", "27795740"),
    ("White Chocolate Chips", ""),
    ("Walnuts (Chopped)", "28912533"),
    ("Graham Cracker Crumbs", ""),
    ("Hazelnuts (Whole)", "31224711"),
    ("Cashews (Whole)", "31224696"),
    ("Pine Nuts", "28912609")
]

const FoodNutritionNDBNumberList = [
    ("All-Purpose Flour", "20481, 20081, 20581, 20381, 20082"),
    ("Bread Flour", "20129, 20083"),
    ("Cake Flour", "20084"),
    ("Whole Wheat Flour", "20649, 20080"),
    ("Self-Rising Flour", "20082"),
    ("Almond Flour", "100273"),
    ("Cornstarch", "20027"),
    ("Cocoa Powder", "19165, 19171, 19166"),
    ("Granulated Sugar", "19335"),
    ("Brown Sugar (packed)", "19334"),
    ("Powdered Sugar", "19336"),
    ("Honey", "19296"),
    ("Maple Syrup", "19353, 19911"),
    ("Corn Syrup", "19349, 19350, 19351"),
    ("Butter", "1001, 1145"),
    ("Milk", "1077, 1082, 1085, 1079"),
    ("Heavy Cream", "1053"),
    ("Sour Cream", "1056"),
    ("Cream Cheese", "1017"),
    ("Yogurt", ""),
    ("Vegetable Oil", "4669, 4513, 4678"),
    ("Olive Oil", "100258, 4063"),
    ("Coconut Oil", "4047"),
    ("Peanut Butter", "16098, 16167, 42291, 16399, 16097, 16150, 16397, 16156, 16155,"),
    ("Chocolate Chips", ""),
    ("Shredded Coconut", "12179"),
    ("Raisins", "9298"),
    ("Chopped Nuts", ""),
    ("Rolled Oats", "20038"),
    ("White Rice (uncooked)", "20444"),
    ("Quinoa (uncooked)", "20035"),
    ("Cornmeal", "35131, 35136, 35137, 20322, 20022, 20522, 20422, 20320, 20020, 20025, 36415, 20323, 20023, 35234, 20324, 20024"),
    ("Breadcrumbs (dry)", ""),
    ("Water", ""),
    ("Table Salt", "2047"),
    ("Caster Sugar", ""),
    ("Coconut Sugar", ""),
    ("Molasses", "19304"),
    ("Golden Syrup", ""),
    ("Agave Nectar", ""),
    ("Pitted Dates (Chopped)", "9421, 9087"),
    ("Dried Cranberries", "9079"),
    ("Sweetened Condensed Milk", "1095"),
    ("Evaporated Milk", "1153, 1097, 1291, 1096"),
    ("Buttermilk", "1088, 1230, 42189"),
    ("Ricotta Cheese", "1036, 1037"),
    ("Mascarpone", ""),
    ("Cottage Cheese", "1015, 1012"),
    ("Grated Parmesan", "1032, 100272"),
    ("Shredded Cheddar", "1009, 1270, 1265, 1168, 1169, 43398, 1260"),
    ("Shredded Mozzarella", "1029, 42304, 43597, 1026, 1028, 1029, 1271"),
    ("Pumpkin Puree", "100385"),
    ("Applesauce", "9401, 9402, 9020, 9019"),
    ("Mashed Banana", "100254, 9040"),
    ("Rye Flour", "100290"),
    ("Oat Flour", "100274"),
    ("Coconut Flour", "100293"),
    ("Semolina", "100270"),
    ("Tapicoa Flour", ""),
    ("Arrowroot Powder", ""),
    ("Pecan Halves", "12142"),
    ("Whole Almonds", "12061"),
    ("Sesame Seeds", "12023, 12201"),
    ("Chia Seeds", "12006"),
    ("Ground Flaxseed", "12220"),
    ("Poppy Seeds", "2033"),
    ("Panko Breadcrumbs", ""),
    ("Steel-Cut Oats", "100282"),
    ("Couscous (Dry)", "20028"),
    ("Bulgur (Dry)", "20012"),
    ("Pearl Barley (Dry)", "20005"),
    ("Vegetable Shortening", "4615"),
    ("Tahini", "12698"),
    ("Almond Butter", "12195"),
    ("White Chocolate Chips", ""),
    ("Walnuts (Chopped)", "12155"),
    ("Graham Cracker Crumbs", "18617, 28302, 18173"),
    ("Hazelnuts (Whole)", "12120"),
    ("Cashews (Whole)", "12087"),
    ("Pine Nuts", "12147")
]

/*No Foundation FOod/ SR Legacy Food

White Chocolate Chips 
Panko Breadcrumbs
Arrowroot Powder
Tapioca Flour
Pumpkin Puree 
Mascarpone
Agave Nectar
Golden Syrup
Coconut Sugar
Caster Sugar
Water
Breadcrumbs
Chopped Nuts
Chocolate Chips


Yogurt too many



/* NDB Number

Yogurt Plain Whole Milk  1116
Yogurt Plain nonfat     100295
Yogurt Greek Plain Whole Milk   1293
Yogurt Greek Plain Nonfat   1256
Sweetened Condensed Milk    1095
Sugars Granulated   19335
Table Salt      2047
Ride White Long Grain Unenriched    20444
Raisins Dark Seedless       9298   
Quinoa Puffed       10043
Peanut Butter Creamy    16098   or      16167
Olive Oil Extra Virgin  4063
Olive Oil Extra Light   100258
Oil Coconut 4047
Oil Corn    4518
Oil Canola  4582
Oats Whhole Grain Steel Cut 100282
Oats Whole Grain Rolled Old Fashioned   20038
Walnuts 12155
Pistachio   12151
Pine Nut    12147
Pecans      12142
Cashew      12087
Almonds     12061
Almonds Dry Roased with salt    12563
Milk WHole  1077
Milk 2%     1079
Milk Nonfat     1085
Milk 1%     1082
Flour Whole Wheat Unenriched    20080
Flour Wheat All Purpose Unenriched, Unbleached  20481
Flour Wheat All Purpose Enriched, Unbleached    20581
FLour Wheat All Purpose Enriched Bleached       20081
Flour Rye   100269
Flour Pastry, Unenriched, unbleached    100256
Flour Oat Whole Grain       100274
FLour Coconut       100293
Flour Bread White Enriched, Unbleached  20083
Flour Barley    20130
Flour 00        100268
Flour Almond        100273
Flaxseed, Ground    12220
Figs, dried     9094
Cream, Sour, Full Fat       1056
Cream Heavy     1053
Cream CHeese Full Fat       1017
Cranberried Dried Sweetened     9079
Cottage CHeese, Full Fat    1012
Chia Seeds Dry, raw     12006
Cheese Rioctta whole milk   1036
Cheese, Parmesan, Grated    100272 OR 1032
Cheese Moxxarella Low moisture, part skim   1029
Cheese Cottage, lowfat 2% milkfat   1015
Cheese, Cheddar     1009
Buttermilk low fat      1088
Butter Stick, Unsalted      1145
Butter Stick Salted         1001
Banana Ripe and Slightly Ripe       9040
Bananas Overripe        100254
Applesauce, unsweetened with added viatmin C        9401
*/

/*
GET /api/v1/index.json = API metadata, license and endpoint list
GET /api/v1/ingredients.json = Every ingredient with density (grams per US cup, TB, tsp, mL)
GET /api/v1/ingredients/{slug}.json = one ingredient plus precomputed cups-> grams, TB->grams, and grams->cups table
GET /api/v1/categories.json = ingredient categories with slugs in each
GET /api/v1/units.json = volumne untils in mL and weight untils in grams
*/

/*Ingredient Object
slug = stable identifer
name = display name (ex. All-Purpose Flour)
category/ category_name = one of 5 groups (flour, sugar, dairy, baking, grain)
aliases = other names of ingredient (plain flour, confectioners sugar, etc.)

grams_per_us_cup = core value; weight in grams of one US cup (236.588mL)
grams_per_us_tablespoon/ grams_per_us_teaspoon = density divided by 16 or 48
grams_per_ml = density in grams/ mL (multiply by any volume in mL to get grams)
ounces_per_us_cup = weight in ounces per US cup */



/*categoryItems.forEach(item => {
    console.log(item);
    let ingredientName = document.createElement("li");
    ingredientName.textContent = item;
    ingredientList.appendChild(ingredientName);

})*/