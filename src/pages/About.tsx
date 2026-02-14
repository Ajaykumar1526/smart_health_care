import { motion } from "framer-motion";
import { Brain, Heart, Shield, Users } from "lucide-react";

const About = () => (
  <div className="container mx-auto px-4 py-12">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl"
    >
      <div className="mb-12 text-center">
        <h1 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
          About <span className="text-gradient">HealthSmart</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          We combine artificial intelligence with medical research to help you understand and manage your health risks proactively.
        </p>
      </div>

      <div className="mb-12 grid gap-6 sm:grid-cols-2">
        {[
          { icon: Brain, title: "AI-Driven", desc: "Our models are built on medical research datasets to provide accurate risk predictions." },
          { icon: Heart, title: "Patient-Centered", desc: "Designed with empathy and clarity so everyone can understand their health data." },
          { icon: Shield, title: "Private & Secure", desc: "Your data never leaves your browser. We process everything locally." },
          { icon: Users, title: "For Everyone", desc: "Free to use, no signup required. Healthcare insights should be accessible to all." },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border bg-card p-6 shadow-sm"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg gradient-primary text-primary-foreground">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-heading text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <h2 className="mb-4 font-heading text-2xl font-bold">How Our Prediction Works</h2>
        <p className="mb-3 text-muted-foreground">
          Our risk assessment engine uses a weighted scoring algorithm inspired by logistic regression models trained on public health datasets. It evaluates factors including:
        </p>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Body Mass Index (BMI) calculated from height and weight</li>
          <li>Blood pressure and blood sugar levels</li>
          <li>Lifestyle factors: smoking, exercise, and stress</li>
          <li>Age-related risk multipliers</li>
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">
          ⚠️ This is a demonstration tool for educational purposes. It does not replace professional medical diagnosis.
        </p>
      </div>
    </motion.div>
  </div>
);

export default About;
