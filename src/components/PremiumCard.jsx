import { motion } from "framer-motion";

function PremiumCard({
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.01,
      }}
      className={`
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        shadow-2xl
        rounded-3xl
        p-6
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

export default PremiumCard;