import React from 'react';
const Footer = () => (
    <footer className="bg-gray-900 border-t border-gray-700 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} UNINOTE. All rights reserved.</p>
      </div>
    </footer>
  );
  export default Footer;