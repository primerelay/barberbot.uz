import { useEffect, useRef, useState, useCallback } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, Download, Printer } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { botInfoApi } from '../../api/bot-info.api';

interface BotInfo {
  clientBotLink: string;
  clientBotUsername: string;
  salonSlug: string;
  salonName: string;
  botDisplayName: string;
  qrCustomText: string;
}

export function BotPage() {
  const { admin } = useAuthStore();
  const salonId = admin?.salonId;
  const [info, setInfo] = useState<BotInfo | null>(null);
  const [copied, setCopied] = useState(false);
  const [customText, setCustomText] = useState('');
  const [saving, setSaving] = useState(false);
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);
  const saveTimeout = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!salonId) return;
    botInfoApi.get(salonId).then((r) => { setInfo(r.data); setCustomText(r.data.qrCustomText || ''); });
  }, [salonId]);

  useEffect(() => {
    if (!info?.clientBotLink || !qrCanvasRef.current) return;
    const size = window.innerWidth < 480 ? 180 : window.innerWidth < 640 ? 200 : 240;
    QRCode.toCanvas(qrCanvasRef.current, info.clientBotLink, { width: size, margin: 2, color: { dark: '#000000', light: '#ffffff' } });
  }, [info?.clientBotLink]);

  const copyLink = useCallback(async () => {
    if (!info) return;
    await navigator.clipboard.writeText(info.clientBotLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [info]);

  const saveQrText = useCallback((text: string) => {
    if (!salonId) return;
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(async () => {
      setSaving(true);
      await botInfoApi.updateQrText(salonId, text);
      setSaving(false);
    }, 800);
  }, [salonId]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value; setCustomText(text); saveQrText(text);
  };

  const downloadQr = useCallback(() => {
    if (!qrCanvasRef.current || !info) return;
    const qrCanvas = qrCanvasRef.current;
    const padding = 20;
    const lineHeight = 16;
    const lines = customText ? customText.split('\n') : [];
    const textBlockHeight = lines.length > 0 ? lines.length * lineHeight + 16 : 0;
    const totalWidth = qrCanvas.width + padding * 2;
    const totalHeight = qrCanvas.height + padding * 2 + textBlockHeight;
    const canvas = document.createElement('canvas');
    canvas.width = totalWidth; canvas.height = totalHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalWidth, totalHeight);
    ctx.drawImage(qrCanvas, padding, padding);
    if (lines.length > 0) {
      ctx.fillStyle = '#000000'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      const textY = qrCanvas.height + padding + 14;
      lines.forEach((line, i) => { ctx.fillText(line, totalWidth / 2, textY + i * lineHeight); });
    }
    const link = document.createElement('a');
    link.download = `${info.salonSlug}-qr.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [info, customText]);

  const printQr = useCallback(() => {
    if (!qrCanvasRef.current) return;
    const dataUrl = qrCanvasRef.current.toDataURL('image/png');
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<html><head><title>QR</title></head><body style="text-align:center;font-family:sans-serif;padding:24px"><img src="${dataUrl}" style="max-width:240px" />${customText ? `<p style="margin-top:10px;white-space:pre-line;font-size:12px">${customText}</p>` : ''}<script>window.onload=function(){window.print()}</script></body></html>`);
    win.document.close();
  }, [customText]);

  if (!salonId) return <p className="text-dim text-xs">Salon topilmadi</p>;
  if (!info) return <div className="flex justify-center py-12"><div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <h1 className="text-lg sm:text-2xl font-bold text-accent mb-3">Telegram Bot</h1>

      {/* Mobilga: bitta ustun stack, desktopga: ikki ustun */}
      <div className="space-y-2.5 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-2.5">
        {/* Bot Link */}
        <div className="bg-surface rounded-xl border border-surface-lighter p-2.5 sm:p-3">
          <h2 className="text-xs font-semibold text-accent mb-1.5">Bot havolasi</h2>
          <div className="flex items-center gap-1">
            <code className="flex-1 bg-surface-lighter px-2 py-1 rounded-md text-[10px] text-accent break-all leading-relaxed">
              {info.clientBotLink}
            </code>
            <button onClick={copyLink} className="shrink-0 p-1 rounded-md hover:bg-surface-lighter text-muted">
              {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
            </button>
          </div>
          <dl className="mt-2 space-y-1 text-[10px]">
            <div className="flex justify-between"><dt className="text-dim">Bot</dt><dd className="text-accent">@{info.clientBotUsername}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Slug</dt><dd className="text-accent">{info.salonSlug}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Nomi</dt><dd className="text-accent">{info.botDisplayName}</dd></div>
          </dl>
        </div>

        {/* QR Code */}
        <div className="bg-surface rounded-xl border border-surface-lighter p-2.5 sm:p-3 flex flex-col items-center">
          <h2 className="text-xs font-semibold text-accent mb-1.5 self-start">QR Code</h2>
          <canvas ref={qrCanvasRef} className="rounded-md" />
          <div className="flex gap-1.5 mt-2">
            <button onClick={downloadQr} className="flex items-center gap-1 px-2.5 py-1 bg-primary text-white rounded-md text-[10px] font-medium">
              <Download size={11} />Yuklash
            </button>
            <button onClick={printQr} className="flex items-center gap-1 px-2.5 py-1 bg-surface-lighter text-accent rounded-md text-[10px] font-medium">
              <Printer size={11} />Chop etish
            </button>
          </div>
        </div>
      </div>

      {/* Custom Text */}
      <div className="bg-surface rounded-xl border border-surface-lighter p-2.5 sm:p-3 mt-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <h2 className="text-xs font-semibold text-accent">QR uchun matn</h2>
          {saving && <span className="text-[9px] text-dim">Saqlanmoqda...</span>}
        </div>
        <textarea
          value={customText}
          onChange={handleTextChange}
          placeholder="Masalan: Salonimizga xush kelibsiz!"
          rows={2}
          className="w-full bg-surface-lighter border border-surface-lighter rounded-md px-2.5 py-1.5 text-[11px] text-accent placeholder:text-dim focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none"
        />
        <p className="text-[9px] text-dim mt-0.5">QR bilan birga yuklab olinadi</p>
      </div>
    </div>
  );
}
