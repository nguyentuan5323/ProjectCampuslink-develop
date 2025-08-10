import React from 'react';

interface DeliveryOptionProps {
  options: Array<{
    id: string;
    label: string;
    time?: string;
    price: string;
  }>;
  selected: string;
  onChange: (id: string) => void;
}

const DeliveryOption: React.FC<DeliveryOptionProps> = ({ options, selected, onChange }) => {
  return (
    <div className="space-y-2">
      {options.map((option) => (
        <div
          key={option.id}
          className={`p-3 border rounded-lg cursor-pointer ${selected === option.id ? 'border-tiki-primary bg-blue-50' : 'border-gray-200'}`}
          onClick={() => onChange(option.id)}
        >
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">{option.label}</span>
              {option.time && <span className="ml-2 text-sm">{option.time}</span>}
            </div>
            <span className="font-medium">{option.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DeliveryOption;