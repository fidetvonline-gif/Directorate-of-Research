import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  CreditCard, 
  ShieldCheck, 
  Key, 
  Globe, 
  Save, 
  RefreshCw,
  ExternalLink,
  Info
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AdminPaymentSettings() {
  const [activeGateway, setActiveGateway] = useState<'paystack' | 'remita' | 'flutterwave'>('paystack');
  const [isTestMode, setIsTestMode] = useState(true);
  const [loading, setLoading] = useState(false);

  const [gatewayConfig, setGatewayConfig] = useState({
    paystack: {
      publicKey: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxx',
      secretKey: 'sk_test_xxxxxxxxxxxxxxxxxxxxxxxx',
      merchantId: ''
    },
    remita: {
      merchantId: '25479125',
      serviceTypeId: '4430731',
      apiKey: '1946',
      apiHash: ''
    },
    flutterwave: {
      publicKey: 'FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxxxxx',
      secretKey: 'FLWSECK_TEST-xxxxxxxxxxxxxxxxxxxxxxxx',
      encryptionKey: ''
    }
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Payment gateway configuration saved');
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">Payment Gateway Settings</h2>
          <p className="text-gray-500 mt-1">Configure your preferred Nigerian payment gateway for school fees and other charges.</p>
        </div>
        <Button 
          onClick={handleSave}
          disabled={loading}
          className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6 h-12 flex items-center gap-2 shadow-lg shadow-brand-primary/20 transition-all"
        >
          {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          Save Configuration
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-3xl p-6 space-y-4">
            <h4 className="font-bold text-brand-text flex items-center gap-2">
              <Globe className="h-5 w-5 text-brand-primary" />
              Select Gateway
            </h4>
            <div className="space-y-2">
              <button 
                onClick={() => setActiveGateway('paystack')}
                className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  activeGateway === 'paystack' ? 'border-brand-primary bg-brand-primary/5' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <span className="font-bold">Paystack</span>
                {activeGateway === 'paystack' && <CheckCircle2 className="h-5 w-5 text-brand-primary" />}
              </button>
              <button 
                onClick={() => setActiveGateway('remita')}
                className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  activeGateway === 'remita' ? 'border-brand-primary bg-brand-primary/5' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <span className="font-bold">Remita</span>
                {activeGateway === 'remita' && <CheckCircle2 className="h-5 w-5 text-brand-primary" />}
              </button>
              <button 
                onClick={() => setActiveGateway('flutterwave')}
                className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  activeGateway === 'flutterwave' ? 'border-brand-primary bg-brand-primary/5' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <span className="font-bold">Flutterwave</span>
                {activeGateway === 'flutterwave' && <CheckCircle2 className="h-5 w-5 text-brand-primary" />}
              </button>
            </div>
          </Card>

          <Card className="border-none shadow-sm rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-brand-text">Environment</h4>
              <Badge className={isTestMode ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}>
                {isTestMode ? 'Test Mode' : 'Live Mode'}
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <span className="text-sm font-medium">Enable Test Mode</span>
              <Switch checked={isTestMode} onCheckedChange={setIsTestMode} />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Use test mode to verify transactions without charging real money. Switch to live mode for production.
            </p>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <CardHeader className="p-8 border-b border-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl capitalize">{activeGateway} Configuration</CardTitle>
                  <CardDescription>Enter your API credentials from your {activeGateway} dashboard.</CardDescription>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Key className="h-6 w-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSave} className="space-y-6">
                {activeGateway === 'paystack' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="paystack-public">Public Key</Label>
                      <Input 
                        id="paystack-public" 
                        value={gatewayConfig.paystack.publicKey}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, paystack: {...gatewayConfig.paystack, publicKey: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paystack-secret">Secret Key</Label>
                      <Input 
                        id="paystack-secret" 
                        type="password"
                        value={gatewayConfig.paystack.secretKey}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, paystack: {...gatewayConfig.paystack, secretKey: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                  </div>
                )}

                {activeGateway === 'remita' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="remita-merchant">Merchant ID</Label>
                      <Input 
                        id="remita-merchant" 
                        value={gatewayConfig.remita.merchantId}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, remita: {...gatewayConfig.remita, merchantId: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="remita-service">Service Type ID</Label>
                      <Input 
                        id="remita-service" 
                        value={gatewayConfig.remita.serviceTypeId}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, remita: {...gatewayConfig.remita, serviceTypeId: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="remita-api">API Key</Label>
                      <Input 
                        id="remita-api" 
                        type="password"
                        value={gatewayConfig.remita.apiKey}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, remita: {...gatewayConfig.remita, apiKey: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                  </div>
                )}

                {activeGateway === 'flutterwave' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="flw-public">Public Key</Label>
                      <Input 
                        id="flw-public" 
                        value={gatewayConfig.flutterwave.publicKey}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, flutterwave: {...gatewayConfig.flutterwave, publicKey: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="flw-secret">Secret Key</Label>
                      <Input 
                        id="flw-secret" 
                        type="password"
                        value={gatewayConfig.flutterwave.secretKey}
                        onChange={(e) => setGatewayConfig({...gatewayConfig, flutterwave: {...gatewayConfig.flutterwave, secretKey: e.target.value}})}
                        className="h-12 bg-gray-50 border-none rounded-xl font-mono text-sm" 
                      />
                    </div>
                  </div>
                )}

                <div className="p-4 bg-blue-50 rounded-2xl flex gap-3">
                  <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-blue-900">Webhook URL</p>
                    <p className="text-xs text-blue-700 leading-relaxed">
                      Copy this URL to your gateway's webhook settings to receive payment notifications:
                    </p>
                    <div className="mt-2 p-2 bg-white rounded-lg text-xs font-mono text-gray-600 border border-blue-100">
                      https://ukana-portal.edu.ng/api/payments/webhook
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <ShieldCheck className="h-4 w-4 text-green-500" />
                    Securely encrypted
                  </div>
                  <Button variant="ghost" className="text-brand-primary font-bold flex items-center gap-2">
                    Documentation <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CheckCircle2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
