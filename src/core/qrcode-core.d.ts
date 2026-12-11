declare module 'qrcode/lib/core/qrcode.js' {
  export interface QrMatrix {
    modules: {
      size: number;
      get(row: number, col: number): number;
    };
  }
  export function create(
    text: string,
    options?: { errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H' },
  ): QrMatrix;
}
