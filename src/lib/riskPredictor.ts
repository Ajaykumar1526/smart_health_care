export interface HealthFormData {
  age: number;
  height: number;
  weight: number;
  bloodPressure: "normal" | "elevated" | "high" | "very_high";
  bloodSugar: "normal" | "prediabetic" | "diabetic";
  smoking: boolean;
  physicalActivity: "low" | "medium" | "high";
  stressLevel: number;
}

export interface PredictionResult {
  riskPercentage: number;
  riskLevel: "Low" | "Medium" | "High";
  bmi: number;
  bmiCategory: string;
  suggestions: string[];
}

export function calculateBMI(weight: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weight / (heightM * heightM);
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

/**
 * Simulates an ML model prediction using a weighted risk scoring algorithm.
 * In production, this would call a Flask backend with a trained model.
 */
export function predictRisk(data: HealthFormData): PredictionResult {
  const bmi = calculateBMI(data.weight, data.height);
  const bmiCategory = getBMICategory(bmi);

  let score = 0;
  const maxScore = 100;

  // Age risk (0-15)
  if (data.age > 60) score += 15;
  else if (data.age > 45) score += 10;
  else if (data.age > 35) score += 5;

  // BMI risk (0-20)
  if (bmi >= 30) score += 20;
  else if (bmi >= 25) score += 12;
  else if (bmi < 18.5) score += 8;

  // Blood pressure (0-20)
  const bpScores = { normal: 0, elevated: 8, high: 15, very_high: 20 };
  score += bpScores[data.bloodPressure];

  // Blood sugar (0-15)
  const bsScores = { normal: 0, prediabetic: 8, diabetic: 15 };
  score += bsScores[data.bloodSugar];

  // Smoking (0-12)
  if (data.smoking) score += 12;

  // Physical activity (0-10)
  const paScores = { high: 0, medium: 4, low: 10 };
  score += paScores[data.physicalActivity];

  // Stress (0-8)
  score += (data.stressLevel / 10) * 8;

  const riskPercentage = Math.min(Math.round((score / maxScore) * 100), 100);
  const riskLevel: PredictionResult["riskLevel"] =
    riskPercentage <= 30 ? "Low" : riskPercentage <= 60 ? "Medium" : "High";

  const suggestions: string[] = [];
  if (bmi >= 25) suggestions.push("Consider a balanced diet to reduce your BMI. Aim for 30 minutes of daily exercise.");
  if (data.smoking) suggestions.push("Quitting smoking significantly reduces your risk of heart disease and cancer.");
  if (data.physicalActivity === "low") suggestions.push("Increase physical activity to at least 150 minutes per week of moderate exercise.");
  if (data.stressLevel >= 7) suggestions.push("Practice stress management techniques like meditation, yoga, or deep breathing.");
  if (data.bloodPressure !== "normal") suggestions.push("Monitor your blood pressure regularly and consult your doctor about management strategies.");
  if (data.bloodSugar !== "normal") suggestions.push("Manage blood sugar through diet, regular meals, and monitoring. Consult an endocrinologist.");
  if (suggestions.length === 0) suggestions.push("Great job! Maintain your healthy lifestyle with regular checkups and a balanced diet.");

  return { riskPercentage, riskLevel, bmi, bmiCategory, suggestions };
}
