import jsPDF from "jspdf";
import type { PredictionResult } from "./riskPredictor";

export function downloadHealthReport(result: PredictionResult) {
  const doc = new jsPDF();
  const w = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(15, 118, 196);
  doc.rect(0, 0, w, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("HealthSmart – Risk Report", w / 2, 18, { align: "center" });
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, w / 2, 30, { align: "center" });

  // Reset color
  doc.setTextColor(30, 30, 30);
  let y = 55;

  // Risk overview
  doc.setFontSize(16);
  doc.text("Risk Overview", 20, y);
  y += 10;
  doc.setFontSize(12);

  const riskColor =
    result.riskLevel === "Low" ? [34, 197, 94] : result.riskLevel === "Medium" ? [245, 158, 11] : [239, 68, 68];
  doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
  doc.text(`Risk Level: ${result.riskLevel}`, 20, y);
  y += 8;
  doc.text(`Risk Score: ${result.riskPercentage}%`, 20, y);
  y += 8;
  doc.setTextColor(30, 30, 30);
  doc.text(`BMI: ${result.bmi.toFixed(1)} (${result.bmiCategory})`, 20, y);
  y += 14;

  // Recommendations
  doc.setFontSize(16);
  doc.text("Personalized Recommendations", 20, y);
  y += 10;
  doc.setFontSize(11);

  result.suggestions.forEach((s) => {
    const lines = doc.splitTextToSize(`• ${s}`, w - 40);
    doc.text(lines, 20, y);
    y += lines.length * 6 + 4;
  });

  // Disclaimer
  y += 10;
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  const disclaimer = doc.splitTextToSize(
    "⚠️ Disclaimer: This report is for educational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional.",
    w - 40,
  );
  doc.text(disclaimer, 20, y);

  doc.save("HealthSmart-Risk-Report.pdf");
}
