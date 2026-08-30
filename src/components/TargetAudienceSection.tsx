import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Users, Building } from "lucide-react";

const audiences = [
  { icon: Briefcase, label: "Profissionais autônomos" },
  { icon: MapPin, label: "Empresas locais" },
  { icon: Users, label: "Pequenos negócios" },
  { icon: Building, label: "Especialistas e consultores" },
];

export function TargetAudienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-shell section-focus-b" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            Para quem é
          </span>
          <h2 className="section-title">
            Para negócios que precisam ser{" "}
            <span className="gradient-text">encontrados na internet</span>
          </h2>
          <p className="section-lead">
            Sites profissionais para empresas e profissionais que querem fortalecer sua presença digital.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {audiences.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="premium-card premium-card-hover rounded-2xl p-5 text-center sm:p-6"
            >
              <div className="icon-tile mx-auto mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
