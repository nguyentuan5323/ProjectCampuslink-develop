import React, { useState } from 'react';
import { DeliveryOption, PaymentMethod, Promotion, OrderSummary } from '../components';


const CheckoutPage = () => {
  const [selectedDelivery, setSelectedDelivery] = useState<string>('now');
  const [selectedPayment, setSelectedPayment] = useState<string>('cash');
  const [selectedPromotions, setSelectedPromotions] = useState<string[]>([]);

  const deliveryOptions = [
    { id: 'now', label: 'NOW Giao siêu tốc', time: '2h', price: '25K' },
    { id: 'standard', label: 'Giao tiết kiệm', price: '16K' },
  ];

  const paymentMethods = [
    { id: 'cash', label: 'Thanh toán tiền mặt' },
    { id: 'viettel', label: 'Viettel Money' },
  ];

  const promotions = [
    { id: 'freeship1', label: 'Freeship', description: 'The Shihuan Platinum Không giới hạn' },
    { id: 'freeship2', label: 'Freeship', description: 'The Shihuan Classic Không giới hạn' },
    { id: 'discount50k', label: 'Giảm 50k', description: 'Đơn từ 300k Không giới hạn' },
    { id: 'discount150k', label: 'Giảm 150k', description: 'Đơn từ 150k Không giới hạn' },
    { id: 'discount70k', label: 'Giảm 70k', description: 'Đơn từ 500k Không giới hạn' },
    { id: 'discount30k', label: 'Giảm 30k', description: 'Đơn từ 200k Không giới hạn' },
  ];

  const orderSummary = {
    subtotal: 168000,
    shippingFee: 25000,
    directDiscount: 58000,
    shippingDiscount: 25000,
    total: 110000,
    savings: 84000,
    items: [
      { name: 'Khóa GPT Thực Chiến', quantity: 1, price: 169000, discountPrice: 110000 }
    ]
  };

  const shippingInfo = {
    name: 'Vũ Anh Tú',
    phone: '0842438693',
    address: 'Số 17 Duy Tân, Phường Dịch Vọng, Quận Cầu Giấy, Hà Nội'
  };

  return (
    <div className="checkout-container max-w-md mx-auto p-4 bg-white">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-tiki-primary">TIKI</h1>
        <p className="text-tiki-secondary">Tốt & Nhanh</p>
      </header>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Thanh toán</h2>
        
        <div className="mb-6">
          <h3 className="font-medium mb-2">Chọn hình thức giao hàng</h3>
          <DeliveryOption
            options={deliveryOptions}
            selected={selectedDelivery}
            onChange={setSelectedDelivery}
          />
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-2">Chọn hình thức thanh toán</h3>
          <PaymentMethod
            methods={paymentMethods}
            selected={selectedPayment}
            onChange={setSelectedPayment}
          />
        </div>
      </section>

      <section className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-medium">Khuyến mãi</h3>
          <span className="text-sm text-gray-500">Có thể chọn 2</span>
        </div>
        <Promotion
          promotions={promotions}
          selected={selectedPromotions}
          onChange={setSelectedPromotions}
          maxSelect={2}
        />
      </section>

      <section className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-medium">Giao tới</h3>
          <button className="text-tiki-primary text-sm">Thay đổi</button>
        </div>
        <div className="bg-gray-50 p-3 rounded">
          <p className="font-medium">{shippingInfo.name}</p>
          <p>{shippingInfo.phone}</p>
          <p>{shippingInfo.address}</p>
        </div>
      </section>

      <OrderSummary data={orderSummary} />

      <div className="text-xs text-gray-500 mb-6">
        <p>Bằng việc tiến hành Đặt Mua, bạn đồng ý với các Điều kiện Giao dịch chung.</p>
        <p>Chính sách giải quyết khiếu nại</p>
        <p>Chính sách bảo hành</p>
        <p>Chính sách bảo mật</p>
      </div>

      <button className="w-full bg-tiki-primary text-white py-3 rounded-lg font-medium">
        Đặt hàng
      </button>
    </div>
  );
};

export default CheckoutPage;