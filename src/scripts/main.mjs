import { selectIngredientCategory } from "./ingredient-weight.mjs";
selectIngredientCategory();


//API 1: Convert Cups to Grams for Ingredients
//const URLConvert = "https://exactcup.github.io/api/v1/";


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
ounces_per_us_cup = weight in ounces per US cup
*/

//ideas for local storage: Saved/ favorite recipes; serving and unit preferences (metric/ imperial; serving multipliers, dietary filters), active filters