import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="hero bg-gradient-to-br from-blue-400 to-indigo-600 text-white text-center py-20">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold"
      >
        {t("heroTitle")}
      </motion.h1>
      <p className="mt-2 text-xl">{t("heroSubtitle")}</p>
    </section>
  );
}