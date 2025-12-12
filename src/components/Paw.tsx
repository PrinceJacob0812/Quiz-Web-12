import { motion } from "framer-motion";

interface PawProps {
  visible?: boolean;
}

export default function Paw({ visible = true }: PawProps) {
  if (!visible) return null;

  // Correct public asset paths
  const PAW_SRC = "/assets/paw.gif";
  const SPEECH_SRC = "/assets/speech.png";

  return (
    <motion.div
      className="fixed left-6 bottom-16 z-20 pointer-events-none flex items-end gap-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Speech bubble image */}
      <motion.img
  src={SPEECH_SRC}
  alt="Best of luck bubble"
  className="w-[140px] mb-12"
  animate={{ y: [0, -4, 0] }}
  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
/>


      {/* Paw image */}
      <motion.img
        src={PAW_SRC}
        alt="Paw"
        className="w-[120px]"
       
      />
    </motion.div>
  );
}
