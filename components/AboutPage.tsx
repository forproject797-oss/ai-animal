
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
      <h2 className="text-3xl font-bold text-forest-green mb-4">About the AI Animal Identifier</h2>
      <div className="space-y-6 text-gray-700 dark:text-gray-300">
        <p>
          This application is a powerful tool designed for nature enthusiasts, students, and the curious-minded. By leveraging cutting-edge artificial intelligence, it can identify a wide variety of animal species from just a single image.
        </p>
        
        <h3 className="text-2xl font-semibold text-forest-green pt-4 border-t border-gray-200 dark:border-gray-700">How It Works</h3>
        <p>
          The AI Animal Identifier is built as a modern, client-side web application using <span className="font-semibold text-sky-blue">React.js</span> for a dynamic and responsive user interface. The core intelligence of the app is powered by Google's <span className="font-semibold text-savanna-gold">Gemini API</span>.
        </p>
        <ol className="list-decimal list-inside space-y-2 pl-4">
          <li>
            <span className="font-semibold">Image Input:</span> You can either upload a static image from your device or use the live camera feed to capture a photo of an animal in real-time.
          </li>
          <li>
            <span className="font-semibold">AI Analysis:</span> The captured image is securely sent to the Gemini multimodal model. The model analyzes the visual data to recognize the animal.
          </li>
          <li>
            <span className="font-semibold">Information Retrieval:</span> Upon successful identification, the application prompts the AI to provide a wealth of information about the species, including its scientific name, habitat, diet, and even a fun fact. This is all done in a single, efficient API call.
          </li>
          <li>
            <span className="font-semibold">Displaying Results:</span> The identified species and its detailed information, along with a confidence score for the prediction, are presented to you in a clear and beautifully designed result card.
          </li>
        </ol>

        <h3 className="text-2xl font-semibold text-forest-green pt-4 border-t border-gray-200 dark:border-gray-700">Our Mission</h3>
        <p>
          Our goal is to make learning about the natural world more accessible and interactive. We believe that by combining technology and nature, we can foster a deeper appreciation for the incredible biodiversity of our planet.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
