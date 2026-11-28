
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Button({
  children = "Let's Talk",
  href = "#contact",
  variant = "primary",
  className = "",
  showArrow = true,
  onClick,
}) {
  const isExternal = href.startsWith("http");

  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`zugo-button zugo-button--${variant} ${className}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      <span>{children}</span>

      {showArrow && (
        <motion.span
          className="zugo-button__icon"
          whileHover={{ rotate: 45 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </motion.span>
      )}
    </motion.a>
  );
}

export default Button;
