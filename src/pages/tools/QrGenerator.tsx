import React, { useState, useRef } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Download, RefreshCw, Trash2, Link as LinkIcon, Mail, Phone, Wifi, AlignLeft, CheckCircle2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

type QrType = 'text' | 'url' | 'email' | 'phone' | 'wifi';

export function QrGenerator() {
  const tool = tools.find(t => t.id === 'ai-qr-code-generator')!;
  
  const [qrType, setQrType] = useState<QrType>('text');
  
  // States for different types
  const [text, setText] = useState('');
  const [url, setUrl] = useState('https://');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEnc, setWifiEnc] = useState('WPA');
  
  const [isGenerated, setIsGenerated] = useState(false);
  const [qrValue, setQrValue] = useState('');
  const qrRef = useRef<SVGSVGElement>(null);

  const getQrValue = () => {
    switch (qrType) {
      case 'url': return url;
      case 'email': return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      case 'phone': return `tel:${phone}`;
      case 'wifi': return `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPassword};H:false;`;
      case 'text':
      default: return text;
    }
  };

  const handleGenerate = () => {
    const val = getQrValue();
    if (!val || val === 'https://') return;
    setQrValue(val);
    setIsGenerated(true);
  };

  const handleClear = () => {
    setIsGenerated(false);
    setQrValue('');
    setText('');
    setUrl('https://');
    setEmail('');
    setSubject('');
    setMessage('');
    setPhone('');
    setWifiSsid('');
    setWifiPassword('');
  };

  const downloadQR = (format: 'svg' | 'png') => {
    if (!qrRef.current) return;
    const svg = qrRef.current;
    const svgData = new XMLSerializer().serializeToString(svg);
    
    if (format === 'svg') {
      const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'utility-ai-qr-code.svg';
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          const a = document.createElement('a');
          a.download = 'utility-ai-qr-code.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
        }
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  const typeTabs: { id: QrType; label: string; icon: any }[] = [
    { id: 'url', label: 'URL', icon: LinkIcon },
    { id: 'text', label: 'Text', icon: AlignLeft },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'phone', label: 'Phone', icon: Phone },
    { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  ];

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {typeTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <Button 
                  key={tab.id}
                  variant={qrType === tab.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setQrType(tab.id)}
                  className="rounded-full"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              )
            })}
          </div>

          <div className="space-y-4">
            {qrType === 'url' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Website URL <span className="text-destructive">*</span></label>
                <Input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" />
              </div>
            )}
            
            {qrType === 'text' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Custom Text <span className="text-destructive">*</span></label>
                <textarea 
                  value={text} onChange={e => setText(e.target.value)}
                  className="w-full min-h-[120px] p-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                  placeholder="Enter any text here..."
                />
              </div>
            )}

            {qrType === 'email' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address <span className="text-destructive">*</span></label>
                  <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="hello@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Email subject" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea 
                    value={message} onChange={e => setMessage(e.target.value)}
                    className="w-full min-h-[80px] p-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                    placeholder="Message body"
                  />
                </div>
              </>
            )}

            {qrType === 'phone' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number <span className="text-destructive">*</span></label>
                <Input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 234 567 8900" />
              </div>
            )}

            {qrType === 'wifi' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Network Name (SSID) <span className="text-destructive">*</span></label>
                  <Input value={wifiSsid} onChange={e => setWifiSsid(e.target.value)} placeholder="MyWiFiNetwork" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" value={wifiPassword} onChange={e => setWifiPassword(e.target.value)} placeholder="Password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Security</label>
                  <select 
                    value={wifiEnc} onChange={e => setWifiEnc(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="WPA">WPA/WPA2/WPA3</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">None</option>
                  </select>
                </div>
              </>
            )}
          </div>

          <Button size="lg" onClick={handleGenerate} className="w-full">
            Generate QR Code
          </Button>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full">
          {!isGenerated && (
            <div className="h-full min-h-[350px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <p>Your QR code will appear here.</p>
            </div>
          )}
          
          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isGenerated ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-6 bg-muted/30 rounded-xl border border-border space-y-6">
              <div className="flex items-center justify-between text-green-600 dark:text-green-500 font-medium text-sm">
                <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2" /> Generation complete</span>
              </div>
              
              <div className="flex justify-center bg-white p-6 rounded-xl border border-border mx-auto max-w-fit">
                <QRCodeSVG 
                  value={qrValue} 
                  size={200}
                  level="Q"
                  includeMargin={true}
                  ref={qrRef}
                />
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Button size="sm" onClick={() => downloadQR('png')}>
                  <Download className="w-4 h-4 mr-2" /> Download PNG
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => downloadQR('svg')}>
                    <Download className="w-4 h-4 mr-2" /> SVG
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleClear}>
                    <Trash2 className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </ToolPageLayout>
  );
}
