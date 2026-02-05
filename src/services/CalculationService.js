import StorageService from './StorageService';

class CalculationService {
  // Save a new calculation
  async saveCalculation(calculationData) {
    const calculation = {
      weight: calculationData.weight,
      age: calculationData.age,
      gender: calculationData.gender,
      objective: calculationData.objective,
      objectivePercentage: calculationData.objectivePercentage,
      dailyActivity: calculationData.dailyActivity,
      trainingIntensity: calculationData.trainingIntensity,
      trainingHours: calculationData.trainingHours,
      somaticType: calculationData.somaticType,
      results: {
        MB: calculationData.MB,
        MBN: calculationData.MBN,
        MBNNoTraining: calculationData.MBNNoTraining,
        proteinPerKg: calculationData.proteinPerKg,
        fatPerKg: calculationData.fatPerKg,
        carbsPerKg: calculationData.carbsPerKg,
        proteinTotal: calculationData.proteinTotal,
        fatTotal: calculationData.fatTotal,
        carbsTotal: calculationData.carbsTotal,
        carbsTotalNoTraining: calculationData.carbsTotalNoTraining
      }
    };

    return await StorageService.saveCalculation(calculation);
  }

  // Get all calculations
  async getCalculations() {
    return await StorageService.getCalculations();
  }

  // Get latest calculation
  async getLatestCalculation() {
    const calculations = await this.getCalculations();
    if (calculations.length === 0) return null;
    
    return calculations.sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    )[0];
  }

  // Delete a calculation
  async deleteCalculation(id) {
    return await StorageService.removeCalculation(id);
  }

  // Export calculations to JSON
  async exportCalculations() {
    const calculations = await this.getCalculations();
    const exportData = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      calculations: calculations
    };
    
    return JSON.stringify(exportData, null, 2);
  }

  // Calculate macros based on saved calculation
  calculateMacros(calculation, proteinPerKg, weight) {
    const { results } = calculation;
    
    // Protein calories
    const proteinTotal = proteinPerKg * weight;
    const proteinCalories = proteinTotal * 4;
    
    // Fat (half of protein per kg)
    const fatPerKg = proteinPerKg / 2;
    const fatTotal = fatPerKg * weight;
    const fatCalories = fatTotal * 9;
    
    // Carbs (remaining calories)
    const remainingCalories = results.MBN - proteinCalories - fatCalories;
    const carbsTotal = remainingCalories / 4;
    const carbsPerKgValue = carbsTotal / weight;
    
    // Carbs for non-training days
    const remainingCaloriesNoTraining = results.MBNNoTraining - proteinCalories - fatCalories;
    const carbsTotalNoTraining = remainingCaloriesNoTraining / 4;
    
    return {
      proteinPerKg,
      proteinTotal,
      fatPerKg: fatPerKg.toFixed(1),
      fatTotal,
      carbsPerKg: carbsPerKgValue.toFixed(1),
      carbsTotal,
      carbsTotalNoTraining
    };
  }

  // Validate calculation data
  validateCalculationData(data) {
    const required = ['weight', 'age', 'gender'];
    const missing = required.filter(field => !data[field]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }
    
    if (data.weight <= 0) {
      throw new Error('Weight must be greater than 0');
    }
    
    if (data.age <= 0) {
      throw new Error('Age must be greater than 0');
    }
    
    return true;
  }
}

export default new CalculationService();