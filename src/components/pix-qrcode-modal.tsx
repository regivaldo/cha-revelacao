import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface PixQrcodeModalProps {
  pixPayload: string;
  amount: number;
  onClose: () => void;
}

export function PixQrcodeModal({
  pixPayload,
  amount,
  onClose,
}: PixQrcodeModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(pixPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-1">
          Pagamento via PIX
        </h2>
        <p className="text-gray-500 text-sm mb-4">
          Valor: <span className="font-semibold">R$ {amount.toFixed(2)}</span>
        </p>

        <div className="bg-white p-4 rounded-xl border-2 border-gray-100 inline-block mb-4">
          <QRCodeSVG value={pixPayload} size={220} level="M" />
        </div>

        <p className="text-xs text-gray-400 mb-3">
          Escaneie o QR Code ou copie o codigo abaixo
        </p>

        <div className="bg-gray-50 rounded-xl p-3 mb-4">
          <p className="text-xs text-gray-600 break-all font-mono leading-relaxed">
            {pixPayload}
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-medium transition-colors cursor-pointer mb-3"
        >
          {copied ? "Copiado!" : "Copiar codigo PIX"}
        </button>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
