import { motion } from "motion/react";

interface ContentSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function ContentSection({ id, title, children }: ContentSectionProps) {
  return (
    <motion.section
      id={id}
      className="max-w-4xl mx-auto mb-12 p-8 bg-white rounded-xl shadow-lg border border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="mb-6 pb-3 border-b-2 border-blue-200">{title}</h2>
      <div className="space-y-4 leading-relaxed">
        {children}
      </div>
    </motion.section>
  );
}
