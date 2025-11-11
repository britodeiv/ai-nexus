import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Inicial",
    price: "R$ 149",
    period: "/mês",
    description: "Perfeito para pequenas equipes e projetos",
    features: [
      "Até 10.000 chamadas de API/mês",
      "5 modelos de IA incluídos",
      "Suporte por email",
      "Análises básicas",
      "99,9% de uptime SLA",
    ],
    highlighted: false,
  },
  {
    name: "Profissional",
    price: "R$ 499",
    period: "/mês",
    description: "Para empresas em crescimento e escala",
    features: [
      "Até 100.000 chamadas de API/mês",
      "15 modelos de IA incluídos",
      "Suporte prioritário",
      "Análises avançadas",
      "99,99% de uptime SLA",
      "Integrações personalizadas",
    ],
    highlighted: true,
  },
  {
    name: "Empresarial",
    price: "Entre em Contato",
    period: "",
    description: "Para grandes organizações",
    features: [
      "Chamadas de API ilimitadas",
      "Todos os modelos de IA incluídos",
      "Suporte dedicado 24/7",
      "Análises empresariais",
      "99,999% de uptime SLA",
      "Integrações personalizadas",
      "Implantação on-premise",
    ],
    highlighted: false,
  },
];

export const Pricing = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Preços <span className="gradient-text">Simples e Transparentes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Escolha o plano que atende suas necessidades. Todos os planos incluem 14 dias de teste grátis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className={`relative p-8 rounded-2xl ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary"
                  : "bg-card border border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-2">{plan.period}</span>
                  )}
                </div>
              </div>

              <Button
                className={`w-full mb-6 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                    : "bg-card hover:bg-muted border border-border"
                }`}
                size="lg"
              >
                {plan.name === "Empresarial" ? "Falar com Vendas" : "Começar Teste Grátis"}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
