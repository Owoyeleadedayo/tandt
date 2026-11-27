import { motion } from "motion/react";



const AnimatedButton = ({children, stiffness = 300, damping = 15}: {children: React.ReactNode; stiffness?: number; damping?: number}) => {
  return (
    <div>
      <motion.button
        whileHover={{ scale: 1.05, y: 1 }}
        whileTap={{ scale: 0.9, y: 0 }}
        transition={{ type: "spring", stiffness: stiffness, damping: damping }}
        className="text-white font-sans border bg-[#016CCF] border-none px-4 py-2 rounded-xl cursor-pointer"
      >
        {children}
      </motion.button>
    </div>
  );
};

export default AnimatedButton;
