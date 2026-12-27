import {
  BarcodeFormat,
  BinaryBitmap,
  DecodeHintType,
  HybridBinarizer,
  MultiFormatOneDReader,
  QRCodeReader,
  RGBLuminanceSource,
} from "@zxing/library";

/**
 * Lê o código de barras de um quadro da câmera (HU40). A etiqueta de bagagem usa Interleaved 2 of 5 de 10 dígitos; o QR é
 * o do código SID. JavaScript puro: a política de segurança do site não permite WebAssembly. Carregado só ao abrir a
 * câmera (import dinâmico).
 */
const DICAS = new Map<DecodeHintType, unknown>([
  [DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.ITF, BarcodeFormat.CODE_128]],
  [DecodeHintType.ALLOWED_LENGTHS, Int32Array.from([10])],
  [DecodeHintType.TRY_HARDER, true],
]);

// Um a um, e não pelo MultiFormatReader: ele escreve um aviso no console a cada quadro sem código.
const LEITORES = [new MultiFormatOneDReader(DICAS), new QRCodeReader()];

export function lerCodigo(quadro: ImageData): string | null {
  const { data, width, height } = quadro;
  const cinza = new Uint8ClampedArray(width * height);
  for (let i = 0; i < cinza.length; i++) {
    const p = i * 4;
    cinza[i] = (data[p] * 77 + data[p + 1] * 150 + data[p + 2] * 29) >> 8;
  }
  const imagem = new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(cinza, width, height)));
  for (const leitor of LEITORES) {
    try {
      return leitor.decode(imagem, DICAS).getText();
    } catch {
      // Nada neste quadro, ou leitura parcial (dígito verificador, formato): o próximo quadro tenta de novo.
    } finally {
      leitor.reset();
    }
  }
  return null;
}
