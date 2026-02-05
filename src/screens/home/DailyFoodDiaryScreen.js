import React, { useState } from "react";
import { View, Text, SafeAreaView, ScrollView, Modal, TouchableOpacity } from "react-native";
import styled from "styled-components/native";
import Spacer from "../../../components/Spacer";
import Button from "../../../components/Button";
import THEME from "../../../theme/theme";
import InputForScale from "../../../components/InputForScale";
import SectionedMultiSelect from "react-native-sectioned-multi-select";
import Icon from "react-native-vector-icons/MaterialIcons";
import { MaterialIcons } from "@expo/vector-icons";
import foodData from "../../../components/FoodMacroScale";

const DailyFoodDiaryScreen = ({ route }) => {
    const { calories, protein, fat, carbs } = route.params;

    const [mealCount, setMealCount] = useState(0);
    const [snackCount, setSnackCount] = useState(0);
    const [mealPlan, setMealPlan] = useState([]);
    const [mealSelections, setMealSelections] = useState({});
    const [mealResults, setMealResults] = useState({});
    
    // Meal suggestion state
    const [suggestionModalVisible, setSuggestionModalVisible] = useState(false);
    const [currentSuggestionTarget, setCurrentSuggestionTarget] = useState(null);
    const [currentSuggestionMealId, setCurrentSuggestionMealId] = useState(null);
    const [currentSuggestion, setCurrentSuggestion] = useState(null);
    const [savedSuggestions, setSavedSuggestions] = useState({});
    const [generatingSuggestion, setGeneratingSuggestion] = useState(false);

    const handleGenerateMeals = () => {
        const meals = parseInt(mealCount);
        const snacks = parseInt(snackCount);

        if (isNaN(meals) || meals <= 0 || isNaN(snacks) || snacks < 0) {
            alert("Introduceți un număr valid de mese și gustări.");
            return;
        }

        const initialMealCalories = (calories / meals).toFixed(0);
        const initialMealProtein = (protein / meals).toFixed(0);
        const initialMealFat = (fat / meals).toFixed(0);
        const initialMealCarbs = (carbs / meals).toFixed(0);

        const snackCalories = (initialMealCalories * 0.4).toFixed(0);
        const snackProtein = (initialMealProtein * 0.4).toFixed(0);
        const snackFat = (initialMealFat * 0.4).toFixed(0);
        const snackCarbs = (initialMealCarbs * 0.4).toFixed(0);

        const totalSnackCalories = snackCalories * snacks;
        const totalSnackProtein = snackProtein * snacks;
        const totalSnackFat = snackFat * snacks;
        const totalSnackCarbs = snackCarbs * snacks;

        const remainingCalories = calories - totalSnackCalories;
        if (remainingCalories < 0) {
            alert("Prea multe gustări! Reduceți numărul pentru a se încadra în totalul caloric.");
            return;
        }

        const finalMealCalories = (remainingCalories / meals).toFixed(0);
        const finalMealProtein = ((protein - totalSnackProtein) / meals).toFixed(0);
        const finalMealFat = ((fat - totalSnackFat) / meals).toFixed(0);
        const finalMealCarbs = ((carbs - totalSnackCarbs) / meals).toFixed(0);

        const plan = [];
        for (let i = 0; i < Math.max(meals, snacks); i++) {
            if (i < meals) {
                plan.push({
                    type: "meal",
                    number: i + 1,
                    calories: finalMealCalories,
                    protein: finalMealProtein,
                    fat: finalMealFat,
                    carbs: finalMealCarbs,
                });
            }
            if (i < snacks) {
                plan.push({
                    type: "snack",
                    number: i + 1,
                    calories: snackCalories,
                    protein: snackProtein,
                    fat: snackFat,
                    carbs: snackCarbs,
                });
            }
        }

        setMealPlan(plan);
    };

    // const calculateMacrosForMeal = (selectedItems, targetCalories, targetProtein, targetFat, targetCarbs) => {
    //     if (!selectedItems || selectedItems.length === 0) {
    //         return {
    //             macros: [],
    //             totals: {
    //                 calories: 0,
    //                 protein: 0,
    //                 fat: 0,
    //                 carbs: 0,
    //             },
    //         };
    //     }
    //
    //     const foods = selectedItems
    //         .map((id) =>
    //             foodData
    //                 .flatMap((category) => category.children)
    //                 .find((item) => item.id === id)
    //         )
    //         .filter(Boolean);
    //
    //     if (foods.length === 0) {
    //         return {
    //             macros: [],
    //             totals: {
    //                 calories: 0,
    //                 protein: 0,
    //                 fat: 0,
    //                 carbs: 0,
    //             },
    //         };
    //     }
    //
    //     const normalizedFoods = foods.map((food) => ({
    //         id: food.id,
    //         name: food.name,
    //         caloriesPerGram: food.calories / 100 || 0,
    //         proteinPerGram: food.protein / 100 || 0,
    //         fatPerGram: food.fat / 100 || 0,
    //         carbsPerGram: food.carbs / 100 || 0,
    //     }));
    //
    //     let totalCalories = 0,
    //         totalProtein = 0,
    //         totalFat = 0,
    //         totalCarbs = 0;
    //
    //     // Pasul 1: Calcul inițial
    //     const initialResults = normalizedFoods.map((food) => {
    //         const calorieRatio = targetCalories / food.caloriesPerGram || Infinity;
    //         const proteinRatio = targetProtein / food.proteinPerGram || Infinity;
    //         const fatRatio = targetFat / food.fatPerGram || Infinity;
    //         const carbRatio = targetCarbs / food.carbsPerGram || Infinity;
    //
    //         const weightRatio = Math.min(calorieRatio, proteinRatio, fatRatio, carbRatio);
    //         const weight = isFinite(weightRatio) ? Math.round(weightRatio) : 0;
    //
    //         const calories = Math.round(food.caloriesPerGram * weight);
    //         const protein = Math.round(food.proteinPerGram * weight);
    //         const fat = Math.round(food.fatPerGram * weight);
    //         const carbs = Math.round(food.carbsPerGram * weight);
    //
    //         totalCalories += calories;
    //         totalProtein += protein;
    //         totalFat += fat;
    //         totalCarbs += carbs;
    //
    //         return {
    //             id: food.id,
    //             name: food.name,
    //             weight,
    //             calories,
    //             protein,
    //             fat,
    //             carbs,
    //         };
    //     });
    //
    //     // Calculează ce rămâne din macronutrienți
    //     let remainingProtein = Math.max(0, targetProtein - totalProtein);
    //     let remainingFat = Math.max(0, targetFat - totalFat);
    //     let remainingCarbs = Math.max(0, targetCarbs - totalCarbs);
    //
    //     // Pasul 2: Detectăm alimentele majoritare
    //     const highProteinFoods = initialResults.filter((food) => food.proteinPerGram > food.fatPerGram && food.proteinPerGram > food.carbsPerGram);
    //     const highFatFoods = initialResults.filter((food) => food.fatPerGram > food.proteinPerGram && food.fatPerGram > food.carbsPerGram);
    //     const highCarbFoods = initialResults.filter((food) => food.carbsPerGram > food.proteinPerGram && food.carbsPerGram > food.fatPerGram);
    //
    //     const otherFoods = initialResults.filter(
    //         (food) => !highProteinFoods.includes(food) && !highFatFoods.includes(food) && !highCarbFoods.includes(food)
    //     );
    //
    //     // Pasul 3: Distribuim echitabil pentru macronutrienții majoritari
    //     const distributeRemaining = (foods, remaining, key) => {
    //         if (foods.length === 0 || remaining <= 0) return foods;
    //
    //         const equalPortion = remaining / foods.length;
    //
    //         return foods.map((food) => {
    //             const additionalWeight = equalPortion / food[`${key}PerGram`];
    //
    //             return {
    //                 ...food,
    //                 weight: Math.round(food.weight + additionalWeight),
    //                 calories: Math.round(food.caloriesPerGram * (food.weight + additionalWeight)),
    //                 protein: Math.round(food.proteinPerGram * (food.weight + additionalWeight)),
    //                 fat: Math.round(food.fatPerGram * (food.weight + additionalWeight)),
    //                 carbs: Math.round(food.carbsPerGram * (food.weight + additionalWeight)),
    //             };
    //         });
    //     };
    //
    //     const adjustedProteinFoods = distributeRemaining(highProteinFoods, remainingProtein, "protein");
    //     const adjustedFatFoods = distributeRemaining(highFatFoods, remainingFat, "fat");
    //     const adjustedCarbFoods = distributeRemaining(highCarbFoods, remainingCarbs, "carbs");
    //
    //     // Pasul 4: Combinăm rezultatele
    //     const finalResults = [...adjustedProteinFoods, ...adjustedFatFoods, ...adjustedCarbFoods, ...otherFoods];
    //
    //     // Pasul 5: Recalculăm totalurile finale
    //     const finalTotals = finalResults.reduce(
    //         (totals, food) => {
    //             totals.calories += food.calories;
    //             totals.protein += food.protein;
    //             totals.fat += food.fat;
    //             totals.carbs += food.carbs;
    //             return totals;
    //         },
    //         { calories: 0, protein: 0, fat: 0, carbs: 0 }
    //     );
    //
    //     // Verificăm dacă valorile totale sunt în limitele țintelor specificate
    //     const adjustedTotals = {
    //         calories: Math.min(targetCalories, finalTotals.calories),
    //         protein: Math.min(targetProtein, finalTotals.protein),
    //         fat: Math.min(targetFat, finalTotals.fat),
    //         carbs: Math.min(targetCarbs, finalTotals.carbs),
    //     };
    //
    //     return {
    //         macros: finalResults,
    //         totals: adjustedTotals,
    //     };
    // };

    const calculateMacrosForMeal = (selectedItems, targetCalories, targetProtein, targetFat, targetCarbs) => {
        if (!selectedItems || selectedItems.length === 0) {
            return {
                macros: [],
                totals: {
                    calories: 0,
                    protein: 0,
                    fat: 0,
                    carbs: 0,
                },
            };
        }

        const foods = selectedItems
            .map((id) =>
                foodData
                    .flatMap((category) => category.children)
                    .find((item) => item.id === id)
            )
            .filter(Boolean);

        if (foods.length === 0) {
            return {
                macros: [],
                totals: {
                    calories: 0,
                    protein: 0,
                    fat: 0,
                    carbs: 0,
                },
            };
        }

        // Convert targets to numbers
        const targets = {
            calories: parseInt(targetCalories),
            protein: parseInt(targetProtein),
            fat: parseInt(targetFat),
            carbs: parseInt(targetCarbs)
        };

        // Normalize food data to per-gram values
        const normalizedFoods = foods.map((food) => ({
            id: food.id,
            name: food.name,
            calories: food.calories / 100,
            protein: food.protein / 100,
            fat: food.fat / 100,
            carbs: food.carbs / 100,
        }));

        // Optimization algorithm: Find portions that get close to targets without exceeding
        let bestResult = null;
        let bestScore = -1;

        // Try different distribution strategies
        for (let strategy = 0; strategy < 3; strategy++) {
            let portions = new Array(normalizedFoods.length).fill(0);
            
            // Strategy 0: Equal distribution starting point
            // Strategy 1: Protein-focused distribution
            // Strategy 2: Macro-balanced distribution
            if (strategy === 0) {
                // Start with small equal portions
                portions = portions.map(() => 20);
            } else if (strategy === 1) {
                // Focus on protein-rich foods first
                portions = normalizedFoods.map((food, index) => {
                    const proteinRatio = food.protein / (food.protein + food.fat + food.carbs);
                    return Math.round(20 + proteinRatio * 30);
                });
            } else {
                // Balance based on macro needs
                portions = normalizedFoods.map((food, index) => {
                    const calorieNeeded = targets.calories / normalizedFoods.length;
                    return Math.round(calorieNeeded / food.calories);
                });
            }

            // Iterative optimization
            let improved = true;
            let iterations = 0;
            
            while (improved && iterations < 50) {
                improved = false;
                iterations++;

                for (let i = 0; i < normalizedFoods.length; i++) {
                    const food = normalizedFoods[i];
                    let bestPortion = portions[i];
                    let bestPortionScore = -1;

                    // Try different portion sizes for this food
                    for (let portion = 0; portion <= 300; portion += 5) {
                        const testPortions = [...portions];
                        testPortions[i] = portion;

                        // Calculate totals with this portion
                        const totals = {
                            calories: 0,
                            protein: 0,
                            fat: 0,
                            carbs: 0
                        };

                        for (let j = 0; j < normalizedFoods.length; j++) {
                            const f = normalizedFoods[j];
                            const p = testPortions[j];
                            totals.calories += f.calories * p;
                            totals.protein += f.protein * p;
                            totals.fat += f.fat * p;
                            totals.carbs += f.carbs * p;
                        }

                        // Check if we exceed any macro (CRITICAL CONSTRAINT)
                        if (totals.calories > targets.calories || 
                            totals.protein > targets.protein || 
                            totals.fat > targets.fat || 
                            totals.carbs > targets.carbs) {
                            continue; // Skip this portion - it exceeds limits
                        }

                        // Calculate score (how close we get to targets without exceeding)
                        const score = (totals.calories / targets.calories) * 0.4 +
                                     (totals.protein / targets.protein) * 0.25 +
                                     (totals.fat / targets.fat) * 0.2 +
                                     (totals.carbs / targets.carbs) * 0.15;

                        if (score > bestPortionScore) {
                            bestPortionScore = score;
                            bestPortion = portion;
                        }
                    }

                    if (bestPortion !== portions[i]) {
                        portions[i] = bestPortion;
                        improved = true;
                    }
                }
            }

            // Calculate final totals and score for this strategy
            const finalTotals = {
                calories: 0,
                protein: 0,
                fat: 0,
                carbs: 0
            };

            for (let i = 0; i < normalizedFoods.length; i++) {
                const food = normalizedFoods[i];
                const portion = portions[i];
                finalTotals.calories += food.calories * portion;
                finalTotals.protein += food.protein * portion;
                finalTotals.fat += food.fat * portion;
                finalTotals.carbs += food.carbs * portion;
            }

            const finalScore = (finalTotals.calories / targets.calories) * 0.4 +
                              (finalTotals.protein / targets.protein) * 0.25 +
                              (finalTotals.fat / targets.fat) * 0.2 +
                              (finalTotals.carbs / targets.carbs) * 0.15;

            if (finalScore > bestScore && 
                finalTotals.calories <= targets.calories &&
                finalTotals.protein <= targets.protein &&
                finalTotals.fat <= targets.fat &&
                finalTotals.carbs <= targets.carbs) {
                
                bestScore = finalScore;
                bestResult = {
                    portions: [...portions],
                    totals: finalTotals
                };
            }
        }

        // If no valid result found, return empty
        if (!bestResult) {
            return {
                macros: [],
                totals: {
                    calories: 0,
                    protein: 0,
                    fat: 0,
                    carbs: 0,
                },
            };
        }

        // Format the result
        const macros = normalizedFoods.map((food, index) => {
            const portion = Math.round(bestResult.portions[index]);
            return {
                id: food.id,
                name: food.name,
                weight: portion,
                calories: Math.round(food.calories * portion),
                protein: Math.round(food.protein * portion),
                fat: Math.round(food.fat * portion),
                carbs: Math.round(food.carbs * portion),
            };
        }).filter(macro => macro.weight > 0); // Only include foods with non-zero portions

        const finalTotals = {
            calories: Math.round(bestResult.totals.calories),
            protein: Math.round(bestResult.totals.protein),
            fat: Math.round(bestResult.totals.fat),
            carbs: Math.round(bestResult.totals.carbs),
        };

        return {
            macros,
            totals: finalTotals,
        };
    };

    // Balanced meal suggestion: Exactly 3 items with role-based positions
    const generateMealSuggestion = (targetCalories, targetProtein, targetFat, targetCarbs) => {
        const targets = {
            calories: parseInt(targetCalories),
            protein: parseInt(targetProtein),
            fat: parseInt(targetFat),
            carbs: parseInt(targetCarbs)
        };

        console.log("🎯 Target macros:", targets);

        // Get all foods from the database
        const allFoods = foodData.flatMap(category => 
            category.children.map(food => ({
                ...food,
                categoryName: category.name
            }))
        );

        // Define role-based food sources with multiple fallback levels
        const getFoodSources = () => ({
            // Level 1: Strict criteria
            protein: allFoods.filter(food => 
                food.protein >= 20 && food.protein > food.carbs && food.protein > food.fat
            ),
            carb: allFoods.filter(food => 
                food.carbs >= 15 && food.carbs > food.protein && food.carbs > food.fat
            ),
            fat: allFoods.filter(food => 
                food.fat >= 10 && food.fat > food.protein && food.fat > food.carbs
            ),
            // Level 2: Moderate criteria  
            proteinFallback: allFoods.filter(food => food.protein >= 15),
            carbFallback: allFoods.filter(food => food.carbs >= 10),
            fatFallback: allFoods.filter(food => food.fat >= 8),
            // Level 3: Minimal criteria
            proteinMinimal: allFoods.filter(food => food.protein >= 10),
            carbMinimal: allFoods.filter(food => food.carbs >= 5),
            fatMinimal: allFoods.filter(food => food.fat >= 5)
        });

        const sources = getFoodSources();
        console.log(`📋 Available foods: ${sources.protein.length} proteins, ${sources.carb.length} carbs, ${sources.fat.length} fats`);

        // Function to select food for specific role
        const selectFoodForRole = (role, excludeIds = []) => {
            const candidates = [
                sources[role].filter(food => !excludeIds.includes(food.id)),
                sources[role + 'Fallback'].filter(food => !excludeIds.includes(food.id)),
                sources[role + 'Minimal'].filter(food => !excludeIds.includes(food.id))
            ];

            for (let level = 0; level < candidates.length; level++) {
                if (candidates[level].length > 0) {
                    return candidates[level][Math.floor(Math.random() * candidates[level].length)];
                }
            }
            return null;
        };

        let bestResult = null;
        let bestScore = -1;

        // Try multiple combinations
        for (let attempt = 0; attempt < 20; attempt++) {
            const selectedFoods = [];
            const selectedIds = [];
            const roleMap = ['protein', 'carb', 'fat']; // Fixed positions: 0=protein, 1=carb, 2=fat

            // Select one food for each role
            let allSelected = true;
            for (let i = 0; i < roleMap.length; i++) {
                const role = roleMap[i];
                const food = selectFoodForRole(role, selectedIds);
                
                if (food) {
                    selectedFoods.push(food);
                    selectedIds.push(food.id);
                } else {
                    console.log(`❌ No ${role} source available for attempt ${attempt + 1}`);
                    allSelected = false;
                    break;
                }
            }

            if (!allSelected || selectedFoods.length !== 3) continue;

            console.log(`\n🔄 Attempt ${attempt + 1} - Role-Based Meal:`);
            console.log(`🥩 Position 0 (Protein): ${selectedFoods[0].name}`);
            console.log(`🍞 Position 1 (Carb): ${selectedFoods[1].name}`);
            console.log(`🥑 Position 2 (Fat): ${selectedFoods[2].name}`);

            // Calculate portions
            const result = calculateMacrosForMeal(selectedIds, targets.calories, targets.protein, targets.fat, targets.carbs);
            
            if (result && result.macros && result.macros.length === 3) {
                // Calculate score
                const caloriePct = Math.min(1, result.totals.calories / targets.calories);
                const proteinPct = Math.min(1, result.totals.protein / targets.protein);
                const fatPct = Math.min(1, result.totals.fat / targets.fat);
                const carbPct = Math.min(1, result.totals.carbs / targets.carbs);
                const score = (caloriePct * 0.3) + (proteinPct * 0.25) + (fatPct * 0.25) + (carbPct * 0.2);

                if (score > bestScore) {
                    bestScore = score;
                    bestResult = {
                        foods: selectedFoods,
                        macros: result.macros,
                        totals: result.totals,
                        score: score,
                        // CRITICAL: Add explicit role mapping
                        roles: ['protein', 'carb', 'fat'], // Position 0=protein, 1=carb, 2=fat
                        roleMap: {
                            protein: selectedFoods[0],
                            carb: selectedFoods[1], 
                            fat: selectedFoods[2]
                        }
                    };
                    console.log("🏆 NEW BEST ROLE-BASED COMBINATION! Score:", score.toFixed(3));
                }
            } else {
                console.log(`⚠️ Invalid result: expected 3 macros, got ${result?.macros?.length || 0}`);
            }
        }

        console.log("\n🎉 FINAL ROLE-BASED RESULT:", bestResult ? 
            `Score ${bestResult.score.toFixed(3)} with roles: ${bestResult.foods.map((f, i) => `${bestResult.roles[i]}=${f.name}`).join(", ")}` : 
            "No valid combination found"
        );
        
        return bestResult;
    };

    const handleSuggestMeal = async (mealId, target) => {
        console.log("=== STARTING MEAL SUGGESTION ===");
        console.log("Meal ID:", mealId);
        console.log("Target values:", target);
        
        setCurrentSuggestionTarget(target);
        setCurrentSuggestionMealId(mealId);
        setGeneratingSuggestion(true);
        setCurrentSuggestion(null);
        setSuggestionModalVisible(true);
        
        // Add small delay to show loading state
        setTimeout(() => {
            try {
                console.log("About to call generateMealSuggestion...");
                const suggestion = generateMealSuggestion(target.calories, target.protein, target.fat, target.carbs);
                console.log("Generated suggestion result:", suggestion);
                
                if (suggestion && suggestion.macros && suggestion.macros.length > 0) {
                    console.log("Setting valid suggestion");
                    setCurrentSuggestion(suggestion);
                } else {
                    console.log("No valid suggestion generated, setting null");
                    setCurrentSuggestion(null);
                }
                
                setGeneratingSuggestion(false);
                console.log("=== MEAL SUGGESTION COMPLETE ===");
            } catch (error) {
                console.error("Error generating meal suggestion:", error);
                setCurrentSuggestion(null);
                setGeneratingSuggestion(false);
            }
        }, 1000);
    };

    const handleRegenerateIndividualFood = (foodIndex, foodType) => {
        if (!currentSuggestion || !currentSuggestionTarget) {
            console.log("❌ No current suggestion or target");
            return;
        }

        // Validate that we have role information
        if (!currentSuggestion.roles || !currentSuggestion.roleMap) {
            console.log("❌ No role information in current suggestion");
            return;
        }

        const targetRole = currentSuggestion.roles[foodIndex];
        console.log(`🔄 Regenerating position ${foodIndex} with role: ${targetRole}`);
        
        // Get all foods from the database
        const allFoods = foodData.flatMap(category => 
            category.children.map(food => ({
                ...food,
                categoryName: category.name
            }))
        );

        // Get current food IDs to avoid duplicates
        const currentFoodIds = currentSuggestion.foods.map(food => food.id);
        const excludeIds = currentFoodIds.filter((_, idx) => idx !== foodIndex); // Exclude all except the one we're replacing

        // Define role-based food sources (same as in generateMealSuggestion)
        const getFoodSources = () => ({
            protein: allFoods.filter(food => 
                food.protein >= 20 && food.protein > food.carbs && food.protein > food.fat
            ),
            carb: allFoods.filter(food => 
                food.carbs >= 15 && food.carbs > food.protein && food.carbs > food.fat
            ),
            fat: allFoods.filter(food => 
                food.fat >= 10 && food.fat > food.protein && food.fat > food.carbs
            ),
            proteinFallback: allFoods.filter(food => food.protein >= 15),
            carbFallback: allFoods.filter(food => food.carbs >= 10),
            fatFallback: allFoods.filter(food => food.fat >= 8),
            proteinMinimal: allFoods.filter(food => food.protein >= 10),
            carbMinimal: allFoods.filter(food => food.carbs >= 5),
            fatMinimal: allFoods.filter(food => food.fat >= 5)
        });

        const sources = getFoodSources();

        // Select replacement food for specific role
        const selectFoodForRole = (role, excludeIds = []) => {
            const candidates = [
                sources[role].filter(food => !excludeIds.includes(food.id)),
                sources[role + 'Fallback'].filter(food => !excludeIds.includes(food.id)),
                sources[role + 'Minimal'].filter(food => !excludeIds.includes(food.id))
            ];

            for (let level = 0; level < candidates.length; level++) {
                if (candidates[level].length > 0) {
                    return candidates[level][Math.floor(Math.random() * candidates[level].length)];
                }
            }
            return null;
        };

        const newFood = selectFoodForRole(targetRole, excludeIds);
        
        if (!newFood) {
            console.log(`❌ No replacement ${targetRole} food available`);
            return;
        }

        console.log(`🆕 Replacing ${targetRole} at position ${foodIndex}: ${currentSuggestion.foods[foodIndex].name} → ${newFood.name}`);

        // Build new foods array maintaining exact positions
        const newFoods = [...currentSuggestion.foods];
        newFoods[foodIndex] = newFood;
        
        // Build ordered IDs for calculation
        const orderedNewFoodIds = newFoods.map(food => food.id);
        
        console.log(`🔗 New food combination: ${newFoods.map((f, i) => `${currentSuggestion.roles[i]}=${f.name}`).join(", ")}`);
        
        // Recalculate with guaranteed order preservation
        const result = calculateMacrosForMeal(
            orderedNewFoodIds, 
            currentSuggestionTarget.calories, 
            currentSuggestionTarget.protein, 
            currentSuggestionTarget.fat, 
            currentSuggestionTarget.carbs
        );

        if (result && result.macros && result.macros.length === 3) {
            // CRITICAL: Create new suggestion with preserved role structure
            const updatedSuggestion = {
                foods: newFoods,
                macros: result.macros,
                totals: result.totals,
                score: 0.8,
                // Preserve role information
                roles: [...currentSuggestion.roles], // Keep same roles: ['protein', 'carb', 'fat']
                roleMap: {
                    protein: newFoods[0],
                    carb: newFoods[1],
                    fat: newFoods[2]
                }
            };

            console.log(`✅ Successfully updated ${targetRole}: ${result.totals.calories} kcal, ${result.totals.protein}g prot, ${result.totals.fat}g fat, ${result.totals.carbs}g carb`);
            setCurrentSuggestion(updatedSuggestion);
        } else {
            console.log(`❌ Calculation failed: expected 3 macros, got ${result?.macros?.length || 0}`);
            console.log("Result:", result);
        }
    };

    const handleRegenerateSuggestion = async () => {
        if (!currentSuggestionTarget) return;
        
        console.log("🔄 Regenerating entire suggestion...");
        setGeneratingSuggestion(true);
        setCurrentSuggestion(null);
        
        // Add small delay to show loading state
        setTimeout(() => {
            try {
                const suggestion = generateMealSuggestion(
                    currentSuggestionTarget.calories, 
                    currentSuggestionTarget.protein, 
                    currentSuggestionTarget.fat, 
                    currentSuggestionTarget.carbs
                );
                
                if (suggestion && suggestion.macros && suggestion.macros.length > 0) {
                    setCurrentSuggestion(suggestion);
                } else {
                    setCurrentSuggestion(null);
                }
                
                setGeneratingSuggestion(false);
            } catch (error) {
                console.error("Error regenerating meal suggestion:", error);
                setCurrentSuggestion(null);
                setGeneratingSuggestion(false);
            }
        }, 1000);
    };

    const handleSaveSuggestion = () => {
        if (currentSuggestion && currentSuggestionMealId) {
            setSavedSuggestions(prev => ({
                ...prev,
                [currentSuggestionMealId]: currentSuggestion
            }));
            setSuggestionModalVisible(false);
            resetSuggestionModal();
        }
    };

    const resetSuggestionModal = () => {
        setCurrentSuggestion(null);
        setCurrentSuggestionTarget(null);
        setCurrentSuggestionMealId(null);
        setGeneratingSuggestion(false);
    };

    const closeSuggestionModal = () => {
        setSuggestionModalVisible(false);
        resetSuggestionModal();
    };

    const handleGenerateMeal = (mealId, target) => {
        const selectedItems = mealSelections[mealId] || [];
        const result = calculateMacrosForMeal(
            selectedItems,
            target.calories,
            target.protein,
            target.fat,
            target.carbs
        );

        setMealResults((prev) => ({ ...prev, [mealId]: result }));
    };

    const handleSelectedItemsChange = (items, mealId) => {
        setMealSelections({ ...mealSelections, [mealId]: items });
    };

    return (
        <Container>
            <ScrollView>
                <InputForScale label="Calorii" icon="battery-high" value={calories.toString()} editable={false} isReadonly={true}/>
                <Spacer size={10} />
                <MacroContainer>
                    <MacroContainerInput>
                        <InputForScale label="Proteine" icon="egg" value={protein.toString()} editable={false} isReadonly={true}/>
                    </MacroContainerInput>
                    <Spacer size={5} />
                    <MacroContainerInput>
                        <InputForScale label="Grăsimi" icon="peanut" value={fat.toString()} editable={false} isReadonly={true}/>
                    </MacroContainerInput>
                    <Spacer size={5} />
                    <MacroContainerInput>
                        <InputForScale label="Carbohidrați" icon="bread-slice" value={carbs.toString()} editable={false} isReadonly={true}/>
                    </MacroContainerInput>
                </MacroContainer>
                <Spacer size={10} />
                <MacroContainer>
                    <MacroContainerInput>
                        <InputForScale label="Mese" icon="food-drumstick" placeholder={"cate mese vrei"} value={mealCount} onChangeText={(text) => setMealCount(text)} />
                    </MacroContainerInput>
                    <Spacer size={5} />
                    <MacroContainerInput>
                        <InputForScale label="Gustări" icon="food-variant" placeholder={"cate gustari vrei"} value={snackCount} onChangeText={(text) => setSnackCount(text)} />
                    </MacroContainerInput>

                </MacroContainer>
                {/*<InputForScale label="Mese" icon="food-drumstick" value={mealCount} onChangeText={(text) => setMealCount(text)} />*/}
                {/*<Spacer size={10} />*/}
                {/*<InputForScale label="Gustări" icon="food-variant" value={snackCount} onChangeText={(text) => setSnackCount(text)} />*/}
                <Spacer size={30} />
                <Button title="Generează planul" onPress={handleGenerateMeals} />
                <Spacer size={30} />

                {mealPlan.map((item, index) => {
                    const mealId = `${item.type}_${item.number}`;
                    const selectedItems = mealSelections[mealId] || [];
                    const result = mealResults[mealId];

                    return (
                        <MealContainer key={index}>
                            <Text>{`${item.type === "meal" ? "Masă" : "Gustare"} ${item.number}`}</Text>

                            <InputForScale label="Calorii" icon="battery-high" value={item.calories} editable={false} isReadonly={true}/>
                            <Spacer size={10} />
                            <MacroContainer>
                                <MacroContainerInput>
                                    <InputForScale label="Proteine" icon="egg" value={item.protein + " g"} editable={false} isReadonly={true}/>
                                </MacroContainerInput>
                                <Spacer size={5} />
                                <MacroContainerInput>
                                    <InputForScale label="Grăsimi" icon="peanut" value={item.fat + " g"} editable={false} isReadonly={true}/>
                                </MacroContainerInput>
                                <Spacer size={5} />
                                <MacroContainerInput>
                                    <InputForScale label="Carbohidrați" icon="bread-slice" value={item.carbs + " g"} editable={false} isReadonly={true}/>
                                </MacroContainerInput>
                            </MacroContainer>
                            <Spacer size={10} />

                            {/*<Text>Calorii: {item.calories}</Text>*/}
                            {/*<Text>Proteine: {item.protein} g</Text>*/}
                            {/*<Text>Grăsimi: {item.fat} g</Text>*/}
                            {/*<Text>Carbohidrați: {item.carbs} g</Text>*/}

                            <SectionedMultiSelect
                                items={foodData}
                                uniqueKey="id"
                                subKey="children"
                                IconRenderer={Icon}
                                selectText="Selectează alimente"
                                showDropDowns={true}
                                onSelectedItemsChange={(items) => handleSelectedItemsChange(items, mealId)}
                                selectedItems={selectedItems}
                                readOnlyHeadings={true}
                                styles={{
                                    container: {
                                        backgroundColor: THEME.background,
                                        maxHeight: 500,
                                        flex: 1,
                                    },
                                    modalWrapper: {
                                        justifyContent: "center",
                                    },
                                    selectToggle: {
                                        borderWidth: 1,
                                        borderColor: THEME.secondary,
                                        borderRadius: THEME.borderRadius,
                                        padding: 10,
                                    },
                                }}
                                colors={{
                                    primary: THEME.forth,
                                    itemBackground: THEME.background,
                                    subItemBackground: THEME.background,
                                    text: THEME.forth,
                                    subText: THEME.third,
                                    chipColor: THEME.forth,
                                    selectToggleTextColor: THEME.forth,
                                }}
                                itemsFlatListProps={{
                                    nestedScrollEnabled: true,
                                }}
                            />

                            <Spacer size={10} />
                            <MacroContainer>
                                <MacroContainerInput>
                                    <Button
                                        title={`Generează ${item.type === "meal" ? "masă" : "gustare"} ${item.number}`}
                                        onPress={() => handleGenerateMeal(mealId, item)}
                                        disabled={selectedItems.length === 0}
                                    />
                                </MacroContainerInput>
                                <Spacer size={5} />
                                <MacroContainerInput>
                                    <Button
                                        title={"Sugerează automat"}
                                        onPress={() => handleSuggestMeal(mealId, item)}
                                        outlined={true}
                                    />
                                </MacroContainerInput>
                            </MacroContainer>
                            <Spacer size={10} />

                            {result &&
                                result.macros.map((macro, idx) => (
                                    <View key={idx}>
                                        <Spacer size={10} />
                                        <InputForScale label={macro.name} value={macro.weight + " g"} editable={false} isReadonly={true}/>
                                        {/*<Text>{`${macro.name}: ${macro.weight} g, ${macro.calories} kcal, ${macro.protein} g proteine, ${macro.fat} g grăsimi, ${macro.carbs} g carbohidrați`}</Text>*/}
                                    </View>
                                ))}
                            {result && (
                                <>
                                    <Spacer size={50} />
                                    <InputForScale label="Pentru alimentelele selectate" icon="battery-high" value={result.totals.calories + " calorii"} editable={false} isReadonly={true}/>
                                    <Spacer size={10} />
                                    <MacroContainer>
                                        <MacroContainerInput>
                                            <InputForScale label="Proteine" icon="egg" value={result.totals.protein + " g"} editable={false} isReadonly={true}/>
                                        </MacroContainerInput>
                                        <Spacer size={5} />
                                        <MacroContainerInput>
                                            <InputForScale label="Grăsimi" icon="peanut" value={result.totals.fat + " g"} editable={false} isReadonly={true}/>
                                        </MacroContainerInput>
                                        <Spacer size={5} />
                                        <MacroContainerInput>
                                            <InputForScale label="Carbohidrați" icon="bread-slice" value={result.totals.carbs + " g"} editable={false} isReadonly={true}/>
                                        </MacroContainerInput>
                                    </MacroContainer>
                                </>
                                // <Text>
                                //     Total: {result.totals.calories} kcal, {result.totals.protein} g proteine,{" "}
                                //     {result.totals.fat} g grăsimi, {result.totals.carbs} g carbohidrați
                                // </Text>
                            )}

                            {/* Display saved suggestion */}
                            {savedSuggestions[mealId] && (
                                <>
                                    <Spacer size={20} />
                                    <SuggestionHeader>
                                        <MaterialIcons name="auto-awesome" size={24} color={THEME.third} />
                                        <Spacer size={5} />
                                        <Text style={{ color: THEME.third, fontWeight: 'bold', fontSize: 16 }}>
                                            Sugestie automată
                                        </Text>
                                    </SuggestionHeader>
                                    <Spacer size={10} />
                                    
                                    {savedSuggestions[mealId].macros.map((macro, idx) => (
                                        <View key={idx}>
                                            <Spacer size={5} />
                                            <InputForScale 
                                                label={macro.name} 
                                                value={`${macro.weight} g`} 
                                                editable={false} 
                                                isReadonly={true}
                                            />
                                        </View>
                                    ))}
                                    
                                    <Spacer size={15} />
                                    <InputForScale 
                                        label="Sugestie - Total calorii" 
                                        icon="battery-high" 
                                        value={`${savedSuggestions[mealId].totals.calories} calorii`} 
                                        editable={false} 
                                        isReadonly={true}
                                    />
                                    <Spacer size={10} />
                                    <MacroContainer>
                                        <MacroContainerInput>
                                            <InputForScale 
                                                label="Proteine" 
                                                icon="egg" 
                                                value={`${savedSuggestions[mealId].totals.protein} g`} 
                                                editable={false} 
                                                isReadonly={true}
                                            />
                                        </MacroContainerInput>
                                        <Spacer size={5} />
                                        <MacroContainerInput>
                                            <InputForScale 
                                                label="Grăsimi" 
                                                icon="peanut" 
                                                value={`${savedSuggestions[mealId].totals.fat} g`} 
                                                editable={false} 
                                                isReadonly={true}
                                            />
                                        </MacroContainerInput>
                                        <Spacer size={5} />
                                        <MacroContainerInput>
                                            <InputForScale 
                                                label="Carbohidrați" 
                                                icon="bread-slice" 
                                                value={`${savedSuggestions[mealId].totals.carbs} g`} 
                                                editable={false} 
                                                isReadonly={true}
                                            />
                                        </MacroContainerInput>
                                    </MacroContainer>
                                </>
                            )}
                        </MealContainer>
                    );
                })}

                {/* Meal Suggestion Modal - Completely Rebuilt */}
                <Modal
                    animationType="slide"
                    transparent={false}
                    visible={suggestionModalVisible}
                    onRequestClose={closeSuggestionModal}
                >
                    <SafeAreaView style={{ flex: 1, backgroundColor: THEME.background }}>
                        {/* Header */}
                        <View style={{ 
                            flexDirection: 'row', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            padding: 20, 
                            borderBottomWidth: 1, 
                            borderBottomColor: THEME.secondary 
                        }}>
                            <TouchableOpacity onPress={closeSuggestionModal}>
                                <MaterialIcons name="arrow-back" size={28} color={THEME.text} />
                            </TouchableOpacity>
                            <Text style={{ color: THEME.text, fontWeight: 'bold', fontSize: 18 }}>
                                Sugestie de masă
                            </Text>
                            <MaterialIcons name="auto-awesome" size={28} color={THEME.third} />
                        </View>

                        {/* Content */}
                        <View style={{ flex: 1, padding: 20 }}>
                            {generatingSuggestion ? (
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <MaterialIcons name="refresh" size={64} color={THEME.third} />
                                    <Text style={{ color: THEME.text, fontSize: 18, marginTop: 20, textAlign: 'center' }}>
                                        {currentSuggestion === null && !currentSuggestion ? 
                                            "🎲 Generez o nouă combinație..." : 
                                            "🔄 Generez sugestia de masă..."
                                        }
                                    </Text>
                                    <Text style={{ color: THEME.textSecondary, fontSize: 14, marginTop: 10, textAlign: 'center' }}>
                                        Creez masă echilibrată: 1 proteină + 1 carbohidrat + 1 grăsime
                                    </Text>
                                </View>
                            ) : currentSuggestion ? (
                                <ScrollView showsVerticalScrollIndicator={false}>
                                    <Text style={{ color: THEME.text, fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>
                                        🎯 Masă sugerată
                                    </Text>
                                    
                                    <Text style={{ color: THEME.textSecondary, fontSize: 16, textAlign: 'center', marginBottom: 30 }}>
                                        3 alimente echilibrate pentru a atinge țintele tale
                                    </Text>

                                    {/* Food items */}
                                    {currentSuggestion.macros && currentSuggestion.macros.map((macro, idx) => {
                                        // Determine food purpose based on nutritional profile
                                        const food = currentSuggestion.foods.find(f => f.name === macro.name);
                                        let purpose = "🍽️ Aliment";
                                        let borderColor = THEME.third;
                                        
                                        if (food) {
                                            if (food.protein >= 20) {
                                                purpose = "💪 Sursa de proteine";
                                                borderColor = "#e74c3c";
                                            } else if (food.carbs >= 15) {
                                                purpose = "⚡ Sursa de carbohidrați";
                                                borderColor = "#3498db";
                                            } else if (food.fat >= 10) {
                                                purpose = "🥑 Sursa de grăsimi";
                                                borderColor = "#f39c12";
                                            } else if (food.categoryName === "Legume") {
                                                purpose = "🥬 Legumă/fibră";
                                                borderColor = "#27ae60";
                                            }
                                        }
                                        
                                        return (
                                            <TouchableOpacity 
                                                key={idx} 
                                                style={{ 
                                                    backgroundColor: THEME.primary, 
                                                    padding: 20, 
                                                    marginBottom: 15, 
                                                    borderRadius: 15,
                                                    borderLeftWidth: 5,
                                                    borderLeftColor: borderColor,
                                                    borderWidth: 2,
                                                    borderColor: 'transparent'
                                                }}
                                                onPress={() => {
                                                    // Use role-based replacement instead of guessing from food characteristics
                                                    const roleAtPosition = currentSuggestion.roles ? currentSuggestion.roles[idx] : 'protein';
                                                    handleRegenerateIndividualFood(idx, roleAtPosition);
                                                }}
                                                activeOpacity={0.8}
                                            >
                                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                                                    <Text style={{ color: THEME.text, fontSize: 18, fontWeight: 'bold', flex: 1 }}>
                                                        {macro.name}
                                                    </Text>
                                                    <View style={{ alignItems: 'flex-end' }}>
                                                        <Text style={{ color: borderColor, fontSize: 12, fontWeight: 'bold' }}>
                                                            {purpose}
                                                        </Text>
                                                        <Text style={{ color: THEME.textSecondary, fontSize: 10, marginTop: 2 }}>
                                                            👆 Apasă pentru a schimba
                                                        </Text>
                                                    </View>
                                                </View>
                                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                    <Text style={{ color: THEME.textSecondary, fontSize: 16 }}>
                                                        📏 {macro.weight} grame
                                                    </Text>
                                                    <Text style={{ color: THEME.textSecondary, fontSize: 16 }}>
                                                        🔥 {macro.calories} kcal
                                                    </Text>
                                                </View>
                                            </TouchableOpacity>
                                        );
                                    })}

                                    {/* Totals */}
                                    <View style={{ 
                                        backgroundColor: THEME.third, 
                                        padding: 20, 
                                        borderRadius: 15, 
                                        marginVertical: 20 
                                    }}>
                                        <Text style={{ color: THEME.light, fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 }}>
                                            📊 Total nutritional
                                        </Text>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-around', flexWrap: 'wrap' }}>
                                            <View style={{ alignItems: 'center', marginBottom: 10 }}>
                                                <Text style={{ color: THEME.light, fontSize: 24, fontWeight: 'bold' }}>
                                                    {currentSuggestion.totals?.calories || 0}
                                                </Text>
                                                <Text style={{ color: THEME.light, fontSize: 14 }}>calorii</Text>
                                            </View>
                                            <View style={{ alignItems: 'center', marginBottom: 10 }}>
                                                <Text style={{ color: THEME.light, fontSize: 24, fontWeight: 'bold' }}>
                                                    {currentSuggestion.totals?.protein || 0}g
                                                </Text>
                                                <Text style={{ color: THEME.light, fontSize: 14 }}>proteine</Text>
                                            </View>
                                            <View style={{ alignItems: 'center', marginBottom: 10 }}>
                                                <Text style={{ color: THEME.light, fontSize: 24, fontWeight: 'bold' }}>
                                                    {currentSuggestion.totals?.fat || 0}g
                                                </Text>
                                                <Text style={{ color: THEME.light, fontSize: 14 }}>grăsimi</Text>
                                            </View>
                                            <View style={{ alignItems: 'center', marginBottom: 10 }}>
                                                <Text style={{ color: THEME.light, fontSize: 24, fontWeight: 'bold' }}>
                                                    {currentSuggestion.totals?.carbs || 0}g
                                                </Text>
                                                <Text style={{ color: THEME.light, fontSize: 14 }}>carbohidrați</Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* Save button only */}
                                    <View style={{ marginTop: 20 }}>
                                        <Button
                                            title="💾 Salvează masă"
                                            onPress={handleSaveSuggestion}
                                        />
                                    </View>
                                    
                                    <Text style={{ color: THEME.textSecondary, fontSize: 12, textAlign: 'center', marginTop: 15 }}>
                                        💡 Apasă pe orice aliment pentru a-l schimba cu unul similar
                                    </Text>
                                </ScrollView>
                            ) : (
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <MaterialIcons name="error-outline" size={64} color={THEME.text} />
                                    <Text style={{ color: THEME.text, fontSize: 18, textAlign: 'center', marginTop: 20 }}>
                                        Nu s-a putut genera o sugestie
                                    </Text>
                                    <Text style={{ color: THEME.textSecondary, fontSize: 14, textAlign: 'center', margin: 20 }}>
                                        Valorile țintă: {currentSuggestionTarget?.calories} cal, {currentSuggestionTarget?.protein} g prot, {currentSuggestionTarget?.fat} g grăs, {currentSuggestionTarget?.carbs} g carb
                                    </Text>
                                    <View style={{ width: '100%', maxWidth: 200 }}>
                                        <Button
                                            title="🔄 Încearcă din nou"
                                            onPress={handleRegenerateSuggestion}
                                            outlined={true}
                                        />
                                    </View>
                                </View>
                            )}
                        </View>
                    </SafeAreaView>
                </Modal>
            </ScrollView>
        </Container>
    );
};

const Container = styled(SafeAreaView)`
    flex: 1;
    margin: 25px;
`;

const MealContainer = styled(View)`
    margin: 20px 0;
    padding: 15px;
    border: 1px solid #ccc;
    border-radius: 20px;
    background-color: ${THEME.primary};
`;
const MacroContainer = styled(View)`
    flex: 1;
    flex-direction: row;
`;

const MacroContainerInput = styled(View)`
    flex: 1;
`;

const ModalOverlay = styled(View)`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
`;

const ModalContainer = styled(View)`
    width: 90%;
    max-height: 80%;
    background-color: ${THEME.background};
    border-radius: 20px;
    overflow: hidden;
`;

const ModalHeader = styled(View)`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background-color: ${THEME.primary};
    border-bottom: 1px solid ${THEME.secondary};
`;

const ModalTitle = styled(View)`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    flex: 1;
`;

const ModalContent = styled(View)`
    flex: 1;
    padding: 20px;
`;

const SuggestionHeader = styled(View)`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: 10px;
    background-color: ${THEME.primary};
    border-radius: 10px;
    border: 1px solid ${THEME.third};
`;

export default DailyFoodDiaryScreen;
