import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface LIST_ORDER_BY {
  text: string;
}

const LIST_ORDER_BY: LIST_ORDER_BY[] = [{ text: 'sort__popular' }];

const SortBy: React.FC = () => {
  const { t } = useTranslation();
  const [selectedItem, setSelectedItem] = useState<LIST_ORDER_BY>(
    LIST_ORDER_BY[0],
  );
  const buttonRef = useRef<HTMLUListElement>(null);

  const handleSelect = (item: LIST_ORDER_BY) => {
    buttonRef.current?.blur();
    setSelectedItem(item);
  };

  return (
    <div className="flex items-center mt-[36px]">
      <h1 className="mr-[8px] opacity-60">{t('sort__label')}</h1>
      <div className="dropdown">
        <div
          tabIndex={0}
          role="button"
          className="btn m-1 rounded-full bg-transparent font-[400] "
        >
          {t(selectedItem.text)}
          <i className="fa-solid fa-angle-down"></i>
        </div>
        <ul
          ref={buttonRef}
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          {LIST_ORDER_BY.map((item, index) => (
            <li key={index}>
              <a onClick={() => handleSelect(item)}>{t(item.text)}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SortBy;
