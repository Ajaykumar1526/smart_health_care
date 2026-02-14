import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, ShieldCheck, Activity, ClipboardList, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-medical.jpg";

const features = [
  {
    icon: Brain,
    title: "AI Prediction",
    description: "Advanced algorithms analyze your health data to predict disease risk with high accuracy.",
  },
  {
    icon: Activity,
    title: "Instant Risk Score",
    description: "Get your personalized risk percentage in seconds with our real-time analysis engine.",
  },
  {
    icon: ClipboardList,
    title: "Prevention Plan",
    description: "Receive tailored health recommendations and actionable steps to reduce your risks.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Data",
    description: "Your health information is encrypted and never shared. Privacy is our top priority.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Medical technology visualization"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/20" />
        <div className="container relative mx-auto flex flex-col items-center gap-6 px-4 pb-24 pt-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
          >
            AI-Powered Healthcare
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl lg:text-7xl"
          >
            Smart Healthcare{" "}
            <span className="text-gradient">System</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            AI-Powered Early Disease Risk Prediction. Assess your health risks in minutes and receive personalized prevention plans.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex gap-4"
          >
            <Button asChild size="lg" className="gap-2 gradient-primary text-primary-foreground border-0 shadow-lg hover:opacity-90 transition-opacity text-base px-8">
              <Link to="/risk-assessment">
                Check Your Risk <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-24">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
            Why <span className="text-gradient">HealthSmart</span>?
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Our platform combines medical expertise with artificial intelligence to deliver accurate, actionable health insights.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-md">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        <div className="container relative mx-auto flex flex-col items-center gap-6 px-4 py-20 text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Ready to Know Your Risk?
          </h2>
          <p className="max-w-md text-muted-foreground">
            It takes less than 5 minutes. No signup required. Get instant results.
          </p>
          <Button asChild size="lg" className="gap-2 gradient-primary text-primary-foreground border-0 shadow-lg hover:opacity-90 transition-opacity px-8">
            <Link to="/risk-assessment">
              Start Free Assessment <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
