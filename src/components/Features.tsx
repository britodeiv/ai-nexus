import { motion } from "framer-motion";
import { Brain, Zap, Shield, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Modelos de IA Avançados",
    description: "Modelos de aprendizado de máquina de última geração treinados em vastos conjuntos de dados para precisão e desempenho superiores.",
  },
  {
    icon: Zap,
    title: "Extremamente Rápido",
    description: "Processe milhões de pontos de dados em segundos com nossa infraestrutura de IA otimizada e computação de borda.",
  },
  {
    icon: Shield,
    title: "Segurança Empresarial",
    description: "Criptografia de nível bancário e conformidade com padrões SOC 2, GDPR e HIPAA para proteger seus dados.",
  },
  {
    icon: TrendingUp,
    title: "Soluções Escaláveis",
    description: "Escale perfeitamente do protótipo à produção com nossa arquitetura flexível que cresce com você.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Recursos Poderosos para{" "}
            <span className="gradient-text">Empresas Modernas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tudo que você precisa para construir, implantar e escalar aplicações de IA
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="relative h-full p-8 rounded-2xl bg-card border border-border card-glow overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6"
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
