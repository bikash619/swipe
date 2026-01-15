import { motion } from 'framer-motion';
import { Users, Home, Share2 } from 'lucide-react';
import Image from 'next/image';

const NoMoreMatches = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 pb-20"
    >
      {/* Animated GIF Illustration */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative mb-8"
      >
        <Image
          src="/man-with-candy.gif"
          alt="Man with candy animation"
          width={200}
          height={250}
          className="mx-auto"
          unoptimized
        />
      </motion.div>

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mb-8"
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-white text-2xl font-semibold mb-2"
        >
          No more matches
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-gray-400 text-lg"
        >
          currently, until then
        </motion.p>
      </motion.div>

      {/* Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="flex items-center justify-center gap-8"
      >
        {/* Social/Friends icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full hover:bg-gray-800 transition-colors"
        >
          <Users
            size={24}
            className="text-white"
          />
        </motion.button>

        {/* Home icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full hover:bg-gray-800 transition-colors"
        >
          <Home
            size={24}
            className="text-white"
          />
        </motion.button>

        {/* Share icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full hover:bg-gray-800 transition-colors"
        >
          <Share2
            size={24}
            className="text-white"
          />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default NoMoreMatches;
