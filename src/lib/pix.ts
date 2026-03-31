const PIX_KEY = "1e188d44-6b09-4439-8fb9-0b65b0e977df";
const MERCHANT_NAME = "NOME DO TITULAR";
const MERCHANT_CITY = "SAO PAULO";

function padLength(value: string): string {
  return value.length.toString().padStart(2, "0");
}

function tlv(id: string, value: string): string {
  return `${id}${padLength(value)}${value}`;
}

function crc16(payload: string): string {
  const polynomial = 0x1021;
  let crc = 0xffff;

  const bytes = new TextEncoder().encode(payload);
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) {
      if (crc & 0x8000) {
        crc = ((crc << 1) ^ polynomial) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function generatePixPayload(amount: number, txid: string): string {
  const merchantAccountInfo = tlv(
    "26",
    tlv("00", "br.gov.bcb.pix") + tlv("01", PIX_KEY),
  );

  const additionalData = tlv("62", tlv("05", txid));

  const amountStr = amount.toFixed(2);

  let payload =
    tlv("00", "01") +
    tlv("01", "12") +
    merchantAccountInfo +
    tlv("52", "0000") +
    tlv("53", "986") +
    tlv("54", amountStr) +
    tlv("58", "BR") +
    tlv("59", MERCHANT_NAME) +
    tlv("60", MERCHANT_CITY) +
    additionalData;

  payload += "6304";
  payload += crc16(payload);

  return payload;
}

export function generateTxId(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 25; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
