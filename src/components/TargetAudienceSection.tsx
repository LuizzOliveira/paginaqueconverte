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
    <section className="section-shell section-focus-c" ref={ref}>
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
            Sites profissionais para empresas e profissionais que querem{" "}
            <span className="gradient-text">fortalecer sua presença digital</span>
          </h2>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4">
          {audiences.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="premium-card premium-card-hover rounded-2xl p-4 text-center sm:p-6"
            >
              <div className="icon-tile mx-auto mb-3 sm:mb-4 h-11 w-11 sm:h-12 sm:w-12">
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
