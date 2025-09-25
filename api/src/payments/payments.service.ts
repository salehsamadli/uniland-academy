import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentsService {
  async getPackages() {
    // Mock packages data
    return [
      {
        id: 'basic',
        name: 'Əsas Paket',
        description: 'Əsas dərslərə çıxış',
        price: 29.99,
        currency: 'AZN',
        duration: 30, // days
        features: ['Əsas dərslər', 'Test imtahanları', 'Email dəstəyi'],
      },
      {
        id: 'premium',
        name: 'Premium Paket',
        description: 'Bütün dərslərə çıxış',
        price: 59.99,
        currency: 'AZN',
        duration: 90, // days
        features: ['Bütün dərslər', 'Bütün imtahanlar', 'Canlı dərs', 'Prioritet dəstək'],
      },
      {
        id: 'pro',
        name: 'Pro Paket',
        description: 'Tam paket + fərdi məsləhət',
        price: 99.99,
        currency: 'AZN',
        duration: 180, // days
        features: ['Bütün xüsusiyyətlər', 'Fərdi məsləhət', '1-1 dərs', 'Sertifikat'],
      },
    ];
  }

  async createMockCheckout(packageId: string) {
    // Mock checkout response
    return {
      success: true,
      checkoutUrl: `https://mock-payment.uniland.az/checkout/${packageId}`,
      sessionId: `mock_session_${Date.now()}`,
      message: 'Mock checkout session created successfully',
    };
  }
}