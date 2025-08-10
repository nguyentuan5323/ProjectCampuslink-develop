import React from 'react';

interface PromotionProps {
  promotions: Array<{
    id: string;
    label: string;
    description: string;
  }>;
  selected: string[];
  onChange: (ids: string[]) => void;
  maxSelect: number;
}

const Promotion: React.FC<PromotionProps> = ({ promotions, selected, onChange, maxSelect }) => {
  const handleSelect = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter(item => item !== id));
    } else {
      if (selected.length < maxSelect) {
        onChange([...selected, id]);
      }
    }
  };

  return (
    <div className="space-y-2">
      {promotions.map((promo) => (
        <div
          key={promo.id}
          className={`p-3 border rounded-lg cursor-pointer ${selected.includes(promo.id) ? 'border-tiki-primary bg-blue-50' : 'border-gray-200'}`}
          onClick={() => handleSelect(promo.id)}
        >
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">{promo.label}</span>
              <p className="text-sm text-gray-500">{promo.description}</p>
            </div>
            {selected.includes(promo.id) && (
              <span className="text-tiki-primary">✓ Đã chọn</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Promotion;