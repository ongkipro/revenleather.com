import React, {useState} from 'react';
import {useRouteLoaderData} from 'react-router';
import {
  Package,
  MapPin,
  ShieldCheck,
  MessageCircle,
  Truck,
  Mail,
} from 'lucide-react';
import {Badge} from '~/components/ui/Badge';
import {formatMoney} from '~/lib/currency';

interface OrderMock {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  currencyCode?: string;
  financialStatus: 'PAID' | 'PENDING';
  fulfillmentStatus: 'DELIVERED' | 'IN_TRANSIT' | 'PROCESSING';
  trackingNumber?: string;
  courier?: string;
  items: Array<{
    title: string;
    variant: string;
    quantity: number;
    price: number;
    engravedName?: string;
  }>;
}

const SAMPLE_ORDERS: OrderMock[] = [
  {
    id: 'ord_1',
    orderNumber: '#RL-89421',
    date: 'September 18, 2026',
    total: 82,
    financialStatus: 'PAID',
    fulfillmentStatus: 'IN_TRANSIT',
    courier: 'DHL Express Priority',
    trackingNumber: 'DHL-88294102941',
    items: [
      {
        title: 'Bima Sling Bag',
        variant: 'Crazy Horse Tan',
        quantity: 1,
        price: 82,
        engravedName: 'ONGKHI P.',
      },
    ],
  },
  {
    id: 'ord_2',
    orderNumber: '#RL-76120',
    date: 'August 12, 2026',
    total: 39,
    financialStatus: 'PAID',
    fulfillmentStatus: 'DELIVERED',
    courier: 'FedEx International',
    trackingNumber: '003928172910',
    items: [
      {
        title: 'Predator Bifold Wallet',
        variant: 'Dark Brown',
        quantity: 1,
        price: 39,
      },
    ],
  },
];

export function AccountDashboard() {
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'warranty'>('orders');
  const rootData = useRouteLoaderData('root') as {
    localization?: {
      country?: {
        currency?: {
          isoCode?: string;
        };
      };
    } | null;
  } | undefined;
  const currencyCode = rootData?.localization?.country?.currency?.isoCode || 'USD';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 select-none">
      {/* Account Profile Header */}
      <div className="bg-surface rounded-none border border-border-subtle p-6 sm:p-8 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-none bg-surface-elevated border border-accent-cognac/30 text-accent-cognac flex items-center justify-center font-serif text-2xl font-bold">
            PO
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl text-text-primary font-normal">
                Paduka Ongki
              </h1>
              <Badge variant="cognac" size="sm">
                Patron Member
              </Badge>
            </div>
            <p className="text-xs text-text-secondary mt-0.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-text-tertiary" />
              <span>ongki@example.com</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/6281234567890?text=Hello%20Reven%20Leather,%20I%20am%20inquiring%20about%20my%20account"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none border border-border-strong hover:border-emerald-600 text-xs font-mono uppercase tracking-wider text-text-primary hover:text-emerald-700 bg-surface transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp Concierge Desk</span>
          </a>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border-subtle pb-4 mb-6 text-sm font-medium">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-none font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-accent-cognac text-white font-semibold'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Order History ({SAMPLE_ORDERS.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center gap-2 px-4 py-2 rounded-none font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'addresses'
              ? 'bg-accent-cognac text-white font-semibold'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Address Book</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('warranty')}
          className={`flex items-center gap-2 px-4 py-2 rounded-none font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'warranty'
              ? 'bg-accent-cognac text-white font-semibold'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>1-Year Warranty</span>
        </button>
      </div>

      {/* Tab Content 1: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {SAMPLE_ORDERS.map((order) => (
            <div
              key={order.id}
              className="bg-surface rounded-none border border-border-subtle p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border-subtle">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-text-primary">
                      {order.orderNumber}
                    </span>
                    <Badge variant="outline" size="sm">
                      {order.date}
                    </Badge>
                  </div>
                  {order.trackingNumber && (
                    <div className="flex items-center gap-2 text-xs text-text-tertiary mt-1">
                      <Truck className="w-3.5 h-3.5 text-accent-cognac" />
                      <span>
                        {order.courier}:{' '}
                        <strong className="font-mono text-text-primary">
                          {order.trackingNumber}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      order.fulfillmentStatus === 'DELIVERED'
                        ? 'success'
                        : 'cognac'
                    }
                    size="sm"
                  >
                    {order.fulfillmentStatus === 'DELIVERED'
                      ? 'Delivered'
                      : 'In Transit'}
                  </Badge>
                </div>
              </div>

              {/* Items in Order */}
              <div className="py-4 space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs sm:text-sm"
                  >
                    <div>
                      <h4 className="font-semibold text-text-primary">
                        {item.title.replace(/^Reven\s+/i, '')}
                      </h4>
                      <p className="text-xs text-text-tertiary">
                        {item.variant} &times; {item.quantity}
                      </p>
                      {item.engravedName && (
                        <p className="text-[11px] text-accent-cognac font-mono mt-0.5">
                          Monogram: {item.engravedName}
                        </p>
                      )}
                    </div>
                    <span className="font-mono font-bold text-text-primary">
                      {formatMoney(item.price, order.currencyCode || currencyCode)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
                <span className="text-xs text-text-tertiary">
                  Payment Status: <strong className="text-emerald-700">Paid in Full</strong>
                </span>
                <div className="text-right">
                  <span className="text-xs text-text-tertiary mr-2">Total Due:</span>
                  <span className="font-mono font-bold text-base text-accent-cognac">
                    {formatMoney(order.total, order.currencyCode || currencyCode)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 2: Addresses */}
      {activeTab === 'addresses' && (
        <div className="bg-surface rounded-none border border-border-subtle p-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg text-text-primary font-normal">
              Primary Delivery Address
            </h3>
            <Badge variant="cognac" size="sm">
              Default
            </Badge>
          </div>
          <div className="text-xs sm:text-sm text-text-secondary space-y-1 font-light">
            <p className="font-medium text-text-primary">Paduka Ongki</p>
            <p>+62 812-3456-7890</p>
            <p>Jl. Jendral Sudirman No. 45, Kebayoran Baru</p>
            <p>Jakarta Selatan, DKI Jakarta 12190</p>
            <p>Indonesia</p>
          </div>
        </div>
      )}

      {/* Tab Content 3: Warranty */}
      {activeTab === 'warranty' && (
        <div className="bg-surface rounded-none border border-border-subtle p-6 animate-in fade-in duration-200">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className="w-6 h-6 text-accent-cognac" />
            <h3 className="font-serif text-lg text-text-primary font-normal">
              1-Year Craftsman Warranty Protection
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4 font-light">
            All Reven Leather pieces are protected by our comprehensive 1-year craftsman warranty covering seam stitching, zipper sliders, and metal hardware. If your piece requires inspection or servicing, contact our concierge desk with your order number.
          </p>
          <a
            href="https://wa.me/6281234567890?text=Hello%20Reven%20Leather,%20I%20would%20like%20to%20inquire%20about%20warranty%20servicing%20for%20order%20%23RL-89421"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none font-mono text-xs uppercase tracking-wider bg-accent-cognac text-white font-semibold hover:bg-accent-cognac/90 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Initiate Warranty Service via WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
