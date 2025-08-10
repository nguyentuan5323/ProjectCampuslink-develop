import React from 'react';
import { useTranslation } from 'react-i18next';

interface ItemFilterCheckBoxProps {
  labelKey: { key?: string; image?: string };
}

const ItemFilterCheckBox: React.FC<ItemFilterCheckBoxProps> = ({
  labelKey,
}) => {
  const { t } = useTranslation();

  const isFourStar = 'filter-option__from-4-stars' === labelKey.key;

  return (
    <label className="flex items-center gap-[8px] cursor-pointer ">
      <input
        type="checkbox"
        className="checkbox  bg-gray-100 checked:text-primary checked:bg-white  rounded-sm mr-[8px]"
      />
      <img src={labelKey.image} alt={labelKey.image} />
      {isFourStar && (
        <div className="relative">
          <i className="fa-solid fa-star text-[9px]  absolute  right-[-4px] top-[-2.5px] text-gray-400 bg-transparent"></i>
        </div>
      )}
      <span>{t(labelKey.key)}</span>
    </label>
  );
};

export default ItemFilterCheckBox;
