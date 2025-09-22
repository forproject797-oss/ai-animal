
import React from 'react';
import type { AnimalInfo } from '../types';

interface ResultCardProps {
  data: AnimalInfo;
  imagePreview: string | null;
}

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
    <dd className="mt-1 text-sm text-gray-900 dark:text-gray-200 sm:mt-0 sm:col-span-2">{value}</dd>
  </div>
);

const ConfidenceBadge: React.FC<{ level: 'High' | 'Medium' | 'Low' }> = ({ level }) => {
  const baseClasses = 'px-3 py-1 text-sm font-semibold rounded-full inline-block';
  const colorClasses = {
    High: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-orange-100 text-orange-800',
  };
  return <span className={`${baseClasses} ${colorClasses[level]}`}>{level} Confidence</span>;
};

const ResultCard: React.FC<ResultCardProps> = ({ data, imagePreview }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden animate-fade-in">
      <div className="md:flex">
        {imagePreview && (
          <div className="md:w-1/3">
            <img 
              className="object-cover h-48 w-full md:h-full" 
              src={imagePreview} 
              alt={data.commonName} 
            />
          </div>
        )}
        <div className="p-6 md:p-8 flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-3xl font-bold text-forest-green">{data.commonName}</h3>
              <p className="text-md italic text-gray-500 dark:text-gray-400 mt-1">{data.scientificName}</p>
            </div>
            <ConfidenceBadge level={data.confidence} />
          </div>
          <p className="mt-4 text-lg bg-savanna-gold/10 p-4 rounded-lg text-gray-700 dark:text-gray-300">
            <span className="font-bold">Fun Fact:</span> {data.funFact}
          </p>

          <div className="mt-6 border-t border-gray-200 dark:border-gray-700">
            <dl className="divide-y divide-gray-200 dark:divide-gray-700">
              <InfoRow label="Habitat" value={data.habitat} />
              <InfoRow label="Diet" value={data.diet} />
              <InfoRow label="Lifespan" value={data.lifespan} />
              <InfoRow label="Conservation Status" value={data.conservationStatus} />
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
