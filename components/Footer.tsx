
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-400 py-4 mt-8">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} AI Animal Identifier. All rights reserved.</p>
        <p className="text-sm mt-1">Powered by Generative AI</p>
      </div>
    </footer>
  );
};

export default Footer;
