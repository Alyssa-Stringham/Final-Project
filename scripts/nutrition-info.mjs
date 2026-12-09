//put in function called on nutrition-info page
// ex link
//https://fdc.nal.usda.gov/food-details/170284/nutrients
//const usdaFoodLink = document.getElementByID("foodInfoLink");
import { getLocalStorage } from "./get-set-local-storage.mjs";

//const usdaKEY = process.env.REACT_APP_USDA_KEY;
//const usda_demo_key = "api_key=DEMO_KEY";
const usdaBaseURL = "https://api.nal.usda.gov/fdc/v1/food/";
//const otherURL = `${usdaBaseURL}${foodId}?${usda_demo_key}`;

const foodNutritionSection = document.getElementById("foodInfo");

const foodId = getLocalStorage("ID");
const foodName = getLocalStorage("FoodName");
const foodUsdaLink = getLocalStorage("USDA_URL");

const usdaInfoLink = document.getElementById("foodInfoLink");
const foodHeader = document.getElementById("nutritionh2");

usdaInfoLink.innerHTML = `<a href="${foodUsdaLink}" target="_blank">USDA page for this food</a>`;
foodHeader.innerHTML = `Nutrient Information For ${foodName}`;

async function listNutritionInfo() {
    try {
        const response = await fetch(`${usdaBaseURL}${foodId}?${process.REACT_APP_USDA_KEY}`, {
            method: "GET"
        });
        if (response.ok) {
            const data = await response.json();
            console.log(data);

            function getNutritionInfo() {
                data.foodNutrients.forEach(nutrient => {
                    let nutrientInfo = document.createElement("li");
                    let nutrientInfoName = document.createElement("p")
                    let nutrientInfoAmount = document.createElement("p");
                    let nutrientName = nutrient.nutrient.name;
                    let nutrientUnit = nutrient.nutrient.unitName;
                    let nutrientAmount = nutrient.amount;

                    if (typeof nutrientAmount === 'number' && !Number.isNaN(nutrientAmount) && nutrientAmount !== 0) {
                        if (nutrientNumberList.includes(nutrient.nutrient.number)) {
                            let roundedAmount = (nutrientAmount * 1000) / 1000
                            nutrientInfoName.innerHTML = `${nutrientName}`;
                            nutrientInfoName.setAttribute("class", "nutrientName");
                            nutrientInfoAmount.innerHTML = `${roundedAmount} ${nutrientUnit}`;
                            nutrientInfoAmount.setAttribute("class", "nutritionAmount");
                            nutrientInfo.appendChild(nutrientInfoName);
                            nutrientInfo.appendChild(nutrientInfoAmount);
                            foodNutritionSection.appendChild(nutrientInfo);
                        }
                    } else if (nutrientCatList.includes(nutrient.nutrient.name)) {
                        let nutrientType = nutrient.nutrient.name;
                        let nutrientTypeHeader = document.createElement("h3");
                        nutrientTypeHeader.innerHTML = `${nutrientType}`;
                        foodNutritionSection.appendChild(nutrientTypeHeader);
                    }
                });
            }
            getNutritionInfo();
        }
    } catch (error) {
        console.log(error);
    }
}
listNutritionInfo();
//end 645
const nutrientNumberList = ["601", "208", "203", "255", "298", "646", "645", "956", "291", "213", "269.3", "539", "205",
    "956", "291", "213", "269.3", "539", "205", "606", "605", "204", "328", "415", "417", "418", "307", "303", "301", "306", "505"
]

const nutrientCatList = ["Proximates", "Vitamins and Other Components", "Minerals", "Carbohydrates"]
