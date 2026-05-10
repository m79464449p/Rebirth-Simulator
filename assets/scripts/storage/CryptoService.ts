export class CryptoService {
  private static readonly key = 'rebirth-simulator-demo-key';

  static encrypt(text: string): string {
    return this.xor(text);
  }

  static decrypt(text: string): string {
    return this.xor(text);
  }

  private static xor(text: string): string {
    const chars = Array.from(text).map((char, index) => {
      const code = char.charCodeAt(0) ^ this.key.charCodeAt(index % this.key.length);
      return String.fromCharCode(code);
    });
    return chars.join('');
  }
}

