import React from 'react';

interface PaymentMethodProps {
  methods: Array<{
    id: string;
    label: string;
  }>;
  selected: string;
  onChange: (id: string) => void;
}

const PaymentMethod: React.FC<PaymentMethodProps> = ({ methods, selected, onChange }) => {
  return (
    <div className="space-y-2">
      {methods.map((method) => (
        <div
          key={method.id}
          className={`p-3 border rounded-lg cursor-pointer ${selected === method.id ? 'border-tiki-primary bg-blue-50' : 'border-gray-200'}`}
          onClick={() => onChange(method.id)}
        >
          <div className="flex items-center">
            <input
              type="radio"
              checked={selected === method.id}
              onChange={() => {}}
              className="mr-2"
            />
            <span>{method.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PaymentMethod;