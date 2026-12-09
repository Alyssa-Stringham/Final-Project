//API 1: Convert Cups to Grams for Ingredients 
import { setLocalStorage } from "./get-set-local-storage.mjs";

const URLConvert = "https://exactcup.github.io/api/v1/";
const BaseURL = "https://exactcup.github.io/";
const categoryURL = "https://exactcup.github.io/api/";
//const usda_demo_key = "api_key=DEMO_KEY";
//const usdaBaseURL = "https://api.nal.usda.gov/fdc/v1/food/";
//const usdfDemoKey = "https://api.nal.usda.gov/fdc/v1/foods/list?api_key=DEMO_KEY"

const ingredientList = document.querySelector("#ingredientList");

export function selectIngredientCategory() {
    const flourButton = document.getElementById("flour");
    const sugarButton = document.getElementById("sugar");
    const dariyButton = document.getElementById("dairy");
    const bakingButton = document.getElementById("baking");
    const grainButton = document.getElementById("grain");
    const allIngredientsButton = document.getElementById("allIngredients");

    allIngredientsButton.addEventListener("click", function () {
        apiFetchAllIngredients();
        let header = document.querySelector("#categoryHeader");
        header.textContent = "All Ingredients";
    });

    flourButton.addEventListener("click", function () {
        let categoryName = "flour";
        apiFetchIngredient(categoryName);
        let header = document.querySelector("#categoryHeader");
        header.textContent = "Flour & Starches";
    });
    sugarButton.addEventListener("click", function () {
        let categoryName = "sugar";
        apiFetchIngredient(categoryName);
        let header = document.querySelector("#categoryHeader");
        header.textContent = "Sugar & Syrups";
        console.log(categoryName);
    });
    dariyButton.addEventListener("click", function () {
        let categoryName = "dairy";
        apiFetchIngredient(categoryName);
        let header = document.querySelector("#categoryHeader");
        header.textContent = "Dairy & Fats"
    });
    bakingButton.addEventListener("click", function () {
        let categoryName = "baking";
        apiFetchIngredient(categoryName);
        let header = document.querySelector("#categoryHeader");
        header.textContent = "Baking Ingredients";
    });
    grainButton.addEventListener("click", function () {
        let categoryName = "grain";
        apiFetchIngredient(categoryName);
        let header = document.querySelector("#categoryHeader");
        header.textContent = "Grain & Misc";
    });
}


async function apiFetchAllIngredients() {
    try {
        const response = await fetch(`${URLConvert}ingredients.json`, {
            method: "GET"
        });
        if (response.ok) {
            const data = await response.json();
            createIngredientCard(data.ingredients);
        } else { throw Error(await response.text()); }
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
            createIngredientCard(data.ingredients.filter(ingredient => ingredient.category == categoryName));
        } else { throw Error(await response.text()); }
    } catch (error) {
        console.log(error);
    }
}

function createIngredientCard(filteredIngredients) {
    ingredientList.innerHTML = ``;
    filteredIngredients.forEach(ingredient => {
        let ingredientInfo = document.createElement('div');
        let ingredientName = document.createElement('h3');
        let ingredientGrams = document.createElement('p');

        ingredientName.textContent = ingredient.name;
        ingredientGrams.textContent = `Grams per US Cup: ${ingredient.grams_per_us_cup}`;
        ingredientInfo.appendChild(ingredientName);
        ingredientInfo.appendChild(ingredientGrams);
        ingredientInfo.setAttribute("class", "ingredientItem");
        getFoodId(ingredient.name, ingredientInfo);
        ingredientList.appendChild(ingredientInfo);
    })
}

function selectCategory() {
    const categorySelect = document.getElementById("selectIngredientCategory");
    if (categorySelect) {
        categorySelect.addEventListener("change", function () {
            const selected = this.value;
            populateIngredientList(selected);
        });
    }
}
selectCategory();
const ingredientCategoryList = {
    flour: ["All-Purpose Flour", "Bread Flour", "Cake Flour", "Whole Wheat Flour", "Self-Rising Flour", "Almond Flour", "Cornstarch", "Cocoa Powder", "Rye Flour", "Oat Flour", "Coconut Flour", "Semolina", "Tapioca Flour", "Arrowroot Powder"],
    sugar: ["Granulated Sugar", "Brown Sugar (packed)", "Powdered Sugar", "Honey", "Maple Syrup", "Corn Syrup", "Caster Sugar", "Coconut Sugar", "Molasses", "Golden Syrup", "Agave Nectar", "Pitted Dates (Chopped)", "Dried Cranberries"],
    dairy: ["Butter", "Milk", "Heavy Cream", "Sour Cream", "Cream Cheese", "Yogurt", "Vegetable Oil", "Olive Oil", "Coconut Oil", "Peanut Butter", "Sweetened Condensed Milk", "Evaporated Milk", "Buttermilk", "Ricotta Cheese", "Mascarpone", "Cottage Cheese", "Grated Parmesan", "Shredded Cheddar", "Shredded Mozzarella", "Pumpkin Puree", "Applesauce", "Mashed Banana", "Vegetable Shortening", "Almond Butter"],
    baking: ["Chocolate Chips", "Shredded Coconut", "Raisins", "Chopped Nuts", "Pecan Halves", "Whole Almonds", "Sesame Seeds", "Chia Seeds", "Ground Flaxseed", "Poppy Seeds", "White Chocolate Chips", "Walnuts (Chopped)", "Hazelnuts (Whole)", "Cashews (Whole)", "Pinenuts"],
    grain: ["Rolled Oats", "White Rice (uncooked)", "Quinoa (uncooked)", "Cornmeal", "Breadcrumbs (dry)", "Water", "Salt", "Panko Breadcrumbs", "Steel Cut Oats", "Couscous (Dry)", "Bulgur (Dry)", "Pearl Barley (Dry)", "Graham Cracker Crumbs"]
}
function populateIngredientList(selected) {
    const ingredientSelect = document.getElementById("selectIngredientName");

    ingredientSelect.innerHTML = `<option value="" selected disabled>Select Ingredient Name</option>`;

    if (selected && ingredientCategoryList[selected]) {
        ingredientSelect.disabled = false;
        ingredientCategoryList[selected].forEach(ingredient => {
            const option = document.createElement("option");
            option.value = ingredient;
            option.textContent = ingredient;
            ingredientSelect.appendChild(option);
        });
    } else {
        ingredientSelect.disabled = true;
    }
}

const foodIDList = {
    ingredients: [
        {
            "name": "Honey",
            "id": "169640"
        }, {
            "name": "All-Purpose Flour",
            "id": "789890"
        }, {
            "name": "Bread Flour",
            "id": "790146"
        }, {
            "name": "Cake Flour",
            "id": "169723"
        }, {
            "name": "Whole Wheat Flour",
            "id": "790085"
        }, {
            "name": "Self-Rising Flour",
            "id": "168895"
        }, {
            "name": "Almond Flour",
            "id": "2261420"
        }, {
            "name": "Cornstarch",
            "id": "169698"
        }, {
            "name": "Cocoa Powder",
            "id": "169593"
        }, {
            "name": "Granulated Sugar",
            "id": "746784"
        }, {
            "name": "Brown Sugar (packed)",
            "id": "168833"
        }, {
            "name": "Rye Flour",
            "id": "2512375"
        }, {
            "name": "Oat Flour",
            "id": "2261421"
        }, {
            "name": "Coconut Flour",
            "id": "2515382"
        }, {
            "name": "Semolina",
            "id": "2003589"
        }, {
            "name": "Tapioca Flour",
            "id": "2663657"
        }, {
            "name": "Arrowroot Powder",
            "id": "403983"
        }, {
            "name": "Powdered Sugar",
            "id": "169656"
        }, {
            "name": "Maple Syrup",
            "id": "169661"
        }, {
            "name": "Corn Syrup",
            "id": "168837"
        }, {
            "name": "Caster Sugar",
            "id": "2116381"
        }, {
            "name": "Coconut Sugar",
            "id": "2130295"
        }, {
            "name": "Molasses",
            "id": "168820"
        }, {
            "name": "Golden Syrup",
            "id": "2029534"
        }, {
            "name": "Agave Nectar",
            "id": "1488860"
        }, {
            "name": "Pitted Dates (Chopped)",
            "id": "2719782"
        }, {
            "name": "Dried Cranberries",
            "id": "2758976"
        }, {
            "name": "Butter",
            "id": "790508"
        }, {
            "name": "Milk",
            "id": "746778"
        }, {
            "name": "Heavy Cream",
            "id": "2346386"
        }, {
            "name": "Sour Cream",
            "id": "2346387"
        }, {
            "name": "Cream Cheese",
            "id": "2346385"
        }, {
            "name": "Yogurt",
            "id": "2259793"
        }, {
            "name": "Vegetable Oil",
            "id": "171422"
        }, {
            "name": "Olive Oil",
            "id": "748608"
        }, {
            "name": "Coconut Oil",
            "id": "330458"
        }, {
            "name": "Peanut Butter",
            "id": "2262072"
        }, {
            "name": "Sweetened Condensed Milk",
            "id": "2758990"
        }, {
            "name": "Evaporated Milk",
            "id": "172194"
        }, {
            "name": "Buttermilk",
            "id": "172225"
        }, {
            "name": "Ricotta Cheese",
            "id": "746766"
        }, {
            "name": "Mascarpone",
            "id": "2281341"
        }, {
            "name": "Cottage Cheese",
            "id": "328841"
        }, {
            "name": "Grated Parmesan",
            "id": "325036"
        }, {
            "name": "Shredded Cheddar",
            "id": "328637"
        }, {
            "name": "Shredded Mozzarella",
            "id": "170845"
        }, {
            "name": "Pumpkin Puree",
            "id": "2026327"
        }, {
            "name": "Applesauce",
            "id": "167773"
        }, {
            "name": "Mashed Banana",
            "id": "1105314"
        }, {
            "name": "Vegetable Shortening",
            "id": "172327"
        }, {
            "name": "Tahini",
            "id": "170189"
        }, {
            "name": "Almond Butter",
            "id": "2262074"
        }, {
            "name": "Chocolate Chips",
            "id": "2710333"
        }, {
            "name": "Shredded Coconut",
            "id": "168586"
        }, {
            "name": "Raisins",
            "id": "2758980"
        }, {
            "name": "Chopped Nuts",
            "id": "000"
        }, {
            "name": "Pecan Halves",
            "id": "2346395"
        }, {
            "name": "Whole Almonds",
            "id": "2346393"
        }, {
            "name": "Sesame Seeds",
            "id": "170150"
        }, {
            "name": "Chia Seeds",
            "id": "2710819"
        }, {
            "name": "Ground Flaxseed",
            "id": "2262075"
        }, {
            "name": "Poppy Seeds",
            "id": "171330"
        }, {
            "name": "White Chocolate Chips",
            "id": "2157577"
        }, {
            "name": "Walnuts (Chopped)",
            "id": "170187"
        }, {
            "name": "Hazelnuts (Whole)",
            "id": "2515375"
        }, {
            "name": "Cashews (Whole)",
            "id": "2515374"
        }, {
            "name": "Pine Nuts",
            "id": "2346392"
        }, {
            "name": "Rolled Oats",
            "id": "2346396"
        }, {
            "name": "White Rice (uncooked)",
            "id": "168879"
        }, {
            "name": "Quinoa (uncooked)",
            "id": "168874"
        }, {
            "name": "Cornmeal",
            "id": "169697"
        }, {
            "name": "Breadcrumbs (dry)",
            "id": "2290286"
        }, {
            "name": "Water",
            "id": "174158"
        }, {
            "name": "Table Salt",
            "id": "000"
        }, {
            "name": "Panko Breadcrumbs",
            "id": "1862460"
        }, {
            "name": "Steel-Cut Oats",
            "id": "2346397"
        }, {
            "name": "Couscous (Dry)",
            "id": "169699"
        }, {
            "name": "Bulgur (Dry)",
            "id": "2710820"
        }, {
            "name": "Pearl Barley (Dry)",
            "id": "170284"
        }, {
            "name": "Graham Cracker Crumbs",
            "id": "2606511"
        }
    ]
}
function getFoodId(ingredient, ingredientInfo) {
    foodIDList.ingredients.forEach(item => {
        if (ingredient == item.name) {
            console.log(ingredient);
            const foodId = item.id;
            const usdaInfoLink = "https://fdc.nal.usda.gov/food-details/"
            const foodusdaInfoLink = `${usdaInfoLink}${foodId}/nutrients`;
            const foodNutritionLink = document.createElement("p");
            foodNutritionLink.setAttribute("class", "nutritionLink");
            foodNutritionLink.innerHTML = `<a href="nutrition-info.html">View Nutrition Information</a>`
            foodNutritionLink.addEventListener("click", function () {
                setLocalStorage("ID", foodId);
                setLocalStorage("FoodName", item.name);
                setLocalStorage("USDA_URL", foodusdaInfoLink);
            })
            ingredientInfo.appendChild(foodNutritionLink);
        }
    })
}

