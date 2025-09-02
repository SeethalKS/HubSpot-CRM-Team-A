import React from 'react';
import { Users, Building2, Handshake, Ticket } from 'lucide-react';

interface EmptySectionProps {
  title: string;
  icon: string;
}

// Icon mapping
const iconMap: {
  [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>>;
} = {
  users: Users,
  building2: Building2,
  handshake: Handshake,
  ticket: Ticket,
};

const EmptySection: React.FC<EmptySectionProps> = ({ title, icon }) => {
  const Icon = iconMap[icon];

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon className="w-12 h-12 text-gray-400" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          This section is currently empty. Content for {title.toLowerCase()}{' '}
          management will be available soon.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
          Coming Soon
        </button>
      </div>
    </div>
  );
};

export default EmptySection;
