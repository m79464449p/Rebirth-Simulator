import { sys } from 'cc';
import { GameSnapshot } from '../config/GameTypes';
import { CryptoService } from './CryptoService';

const SAVE_KEY = 'rebirth-simulator-save';

export class SaveSystem {
  static save(snapshot: GameSnapshot): void {
    const payload = JSON.stringify(snapshot);
    const encrypted = this.toHex(CryptoService.encrypt(payload));
    sys.localStorage.setItem(SAVE_KEY, encrypted);
  }

  static load(): GameSnapshot | null {
    const raw = sys.localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return null;
    }

    try {
      const payload = CryptoService.decrypt(this.fromHex(raw));
      return JSON.parse(payload) as GameSnapshot;
    } catch (error) {
      console.warn('[SaveSystem] Failed to load save, clearing corrupted data.', error);
      this.clear();
      return null;
    }
  }

  static clear(): void {
    sys.localStorage.removeItem(SAVE_KEY);
  }

  private static toHex(text: string): string {
    return Array.from(text)
      .map((char) => char.charCodeAt(0).toString(16).padStart(4, '0'))
      .join('');
  }

  private static fromHex(hex: string): string {
    const chars: string[] = [];
    for (let index = 0; index < hex.length; index += 4) {
      chars.push(String.fromCharCode(parseInt(hex.slice(index, index + 4), 16)));
    }
    return chars.join('');
  }
}
