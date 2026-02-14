import { useLocation, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, CheckCircle2, AlertTriangle, XCircle, Download } from "lucide-react";
import { downloadHealthReport } from "@/lib/generateReport";
import RiskGauge from "@/components/RiskGauge";
import type { PredictionResult } from "@/lib/riskPredictor";

const levelConfig = {
  Low: { icon: CheckCircle2, colorClass: "text-success", bgClass: "bg-success/10" },
  Medium: { icon: AlertTriangle, colorClass: "text-warning", bgClass: "bg-warning/10" },
  High: { icon: XCircle, colorClass: "text-danger", bgClass: "bg-danger/10" },
};

const Results = () => {
  const location = useLocation();
  const result = (location.state as { result?: PredictionResult })?.result;

  if (!result) return <Navigate to="/risk-assessment" replace />;

  const config = levelConfig[result.riskLevel];
  const LevelIcon = config.icon;

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl"
      >
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-heading text-3xl font-bold md:text-4xl">
            Your <span className="text-gradient">Results</span>
          </h1>
          <p className="text-muted-foreground">Here's your AI-powered health risk analysis.</p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
          {/* Gauge */}
          <div className="mb-8 flex justify-center">
            <RiskGauge percentage={result.riskPercentage} />
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border p-4 text-center">
              <p className="text-sm text-muted-foreground">Risk Level</p>
              <div className={`mt-1 flex items-center justify-center gap-1.5 text-lg font-bold ${config.colorClass}`}>
                <LevelIcon className="h-5 w-5" />
                {result.riskLevel}
              </div>
            </div>
            <div className="rounded-xl border p-4 text-center">
              <p className="text-sm text-muted-foreground">BMI</p>
              <p className="mt-1 text-lg font-bold text-primary">{result.bmi.toFixed(1)}</p>
              <p className="text-xs text-muted-foreground">{result.bmiCategory}</p>
            </div>
            <div className="rounded-xl border p-4 text-center">
              <p className="text-sm text-muted-foreground">Risk Score</p>
              <p className="mt-1 text-lg font-bold text-primary">{result.riskPercentage}%</p>
            </div>
          </div>

          {/* Suggestions */}
          <div className="mb-8">
            <h3 className="mb-4 font-heading text-lg font-semibold">Personalized Recommendations</h3>
            <div className="space-y-3">
              {result.suggestions.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`rounded-xl p-4 ${config.bgClass} border`}
                >
                  <p className="text-sm">{s}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline" className="flex-1 gap-2">
              <Link to="/risk-assessment">
                <ArrowLeft className="h-4 w-4" /> Retake Assessment
              </Link>
            </Button>
            <Button onClick={() => downloadHealthReport(result)} variant="outline" className="flex-1 gap-2">
              <Download className="h-4 w-4" /> Download Report
            </Button>
            <Button asChild className="flex-1 gap-2 gradient-primary text-primary-foreground border-0 hover:opacity-90 transition-opacity">
              <Link to="/">
                <Home className="h-4 w-4" /> Back to Home
              </Link>
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ⚠️ This tool is for educational purposes only. Always consult a healthcare professional for medical advice.
        </p>
      </motion.div>
    </div>
  );
};

export default Results;
