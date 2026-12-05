import React from 'react';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './ChatbotButton.module.css';

const ChatbotButton = () => {
  return (
    <motion.button
      className={styles.chatbotBtn}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => alert("Sample Chatbot Opened!")}
      aria-label="Open Chatbot"
    >
      <MessageSquare size={24} />
    </motion.button>
  );
};

export default ChatbotButton;
