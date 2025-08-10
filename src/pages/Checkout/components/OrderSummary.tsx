import React from 'react';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  discountPrice: number;
}

interface OrderSummaryProps {
  data: {
    subtotal: number;
    shippingFee: number;
    directDiscount: number;
    shippingDiscount: number;
    total: number;
    savings: number;
    items: OrderItem[];
  };
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const OrderSummary: React.FC<OrderSummaryProps> = ({ data }) => {
  return (
    <div className="mb-6 border-t pt-4">
      <h3 className="font-medium mb-3">Đơn hàng</h3>
      
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="flex justify-between mb-2">
            <div>
              <p>{item.name}</p>
              <p className="text-sm text-gray-500">SL: x{item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 line-through">{formatPrice(item.price)}</p>
              <p className="font-medium">{formatPrice(item.discountPrice)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Tổng tiền hàng</span>
          <span>{formatPrice(data.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Phí vận chuyển</span>
          <span>{formatPrice(data.shippingFee)}</span>
        </div>
        <div className="flex justify-between text-tiki-primary">
          <span>Giảm giá trực tiếp</span>
          <span>-{formatPrice(data.directDiscount)}</span>
        </div>
        <div className="flex justify-between text-tiki-primary">
          <span>Giảm giá vận chuyển</span>
          <span>-{formatPrice(data.shippingDiscount)}</span>
        </div>
      </div>

      <div className="border-t pt-3">
        <div className="flex justify-between font-bold text-lg">
          <span>Tổng tiền thanh toán</span>
          <span className="text-tiki-primary">{formatPrice(data.total)}</span>
        </div>
        <p className="text-sm text-tiki-primary text-right">Tiết kiệm {formatPrice(data.savings)}</p>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        (Giá này đã bao gồm thuế GTGT, phí đóng gói, phí vận chuyển và các chi phí phát sinh khác)
      </p>
    </div>
  );
};

export default OrderSummary;