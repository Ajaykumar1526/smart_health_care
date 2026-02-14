import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ArrowRight, Calculator } from "lucide-react";
import { type HealthFormData, predictRisk } from "@/lib/riskPredictor";

const RiskAssessment = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<HealthFormData>({
    age: 30,
    height: 170,
    weight: 70,
    bloodPressure: "normal",
    bloodSugar: "normal",
    smoking: false,
    physicalActivity: "medium",
    stressLevel: 5,
  });

  const bmiPreview = form.height > 0 ? (form.weight / ((form.height / 100) ** 2)).toFixed(1) : "0";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = predictRisk(form);
    navigate("/results", { state: { result } });
  };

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
            Health Risk <span className="text-gradient">Assessment</span>
          </h1>
          <p className="text-muted-foreground">
            Fill in your health details below. Our AI engine will analyze your data and predict your risk level.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm md:p-8">
          {/* Age */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                min={1}
                max={120}
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                min={50}
                max={250}
                value={form.height}
                onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          {/* Weight + BMI preview */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                min={10}
                max={300}
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Calculated BMI</Label>
              <div className="flex h-10 items-center gap-2 rounded-md border bg-muted px-3 text-sm">
                <Calculator className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold text-primary">{bmiPreview}</span>
              </div>
            </div>
          </div>

          {/* Blood Pressure + Sugar */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Blood Pressure</Label>
              <Select
                value={form.bloodPressure}
                onValueChange={(v) => setForm({ ...form, bloodPressure: v as HealthFormData["bloodPressure"] })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal (&lt;120/80)</SelectItem>
                  <SelectItem value="elevated">Elevated (120-129/80)</SelectItem>
                  <SelectItem value="high">High (130-139/80-89)</SelectItem>
                  <SelectItem value="very_high">Very High (140+/90+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Blood Sugar</Label>
              <Select
                value={form.bloodSugar}
                onValueChange={(v) => setForm({ ...form, bloodSugar: v as HealthFormData["bloodSugar"] })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal (&lt;100 mg/dL)</SelectItem>
                  <SelectItem value="prediabetic">Prediabetic (100-125)</SelectItem>
                  <SelectItem value="diabetic">Diabetic (126+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Smoking + Activity */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Smoking</Label>
              <div className="flex h-10 items-center gap-3">
                <Switch
                  checked={form.smoking}
                  onCheckedChange={(v) => setForm({ ...form, smoking: v })}
                />
                <span className="text-sm text-muted-foreground">
                  {form.smoking ? "Yes" : "No"}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Physical Activity</Label>
              <Select
                value={form.physicalActivity}
                onValueChange={(v) => setForm({ ...form, physicalActivity: v as HealthFormData["physicalActivity"] })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Stress Level */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Stress Level</Label>
              <span className="text-sm font-semibold text-primary">{form.stressLevel}/10</span>
            </div>
            <Slider
              value={[form.stressLevel]}
              onValueChange={([v]) => setForm({ ...form, stressLevel: v })}
              min={1}
              max={10}
              step={1}
              className="py-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Relaxed</span>
              <span>Very Stressed</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full gap-2 gradient-primary text-primary-foreground border-0 shadow-lg hover:opacity-90 transition-opacity text-base">
            Predict My Risk <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default RiskAssessment;
