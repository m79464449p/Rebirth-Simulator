import { DemoData } from './DemoData';
import {
  ArtConfig,
  ArtEntry,
  EndingRule,
  EventOption,
  GameDataBundle,
  GameDataFiles,
  GameDataLoadResult,
  StatKey,
  StatMap,
  StoryEvent,
} from './GameTypes';

const STAT_KEYS: StatKey[] = ['life', 'wealth', 'wisdom', 'charm', 'health'];
const COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

export class GameDataLoader {
  static load(files: GameDataFiles): GameDataLoadResult {
    const warnings: string[] = [];
    const data: GameDataBundle = {
      initStats: this.readInitStats(files.initStats, warnings),
      events: this.readEvents(files.events, warnings),
      endings: this.readEndings(files.endings, warnings),
      art: this.readArt(files.art, warnings),
    };

    if (!data.events.some((event) => event.id === 'birth')) {
      warnings.push('events.json 缺少入口事件 birth，已追加内置 birth 事件作为兜底入口。');
      const birth = DemoData.events.find((event) => event.id === 'birth');
      if (birth) {
        data.events.unshift({ ...birth, options: birth.options.map((option) => ({ ...option })) });
      }
    }

    this.validateReferences(data, warnings);
    return { data, warnings };
  }

  private static readInitStats(raw: unknown, warnings: string[]): StatMap {
    if (!this.isRecord(raw)) {
      warnings.push('init_stats.json 未配置或格式无效，已使用内置初始属性。');
      return { ...DemoData.initStats };
    }

    const stats = { ...DemoData.initStats };
    for (const key of STAT_KEYS) {
      const value = raw[key];
      if (typeof value === 'number' && Number.isFinite(value)) {
        stats[key] = this.clamp(Math.round(value), 0, 100);
      } else {
        warnings.push(`init_stats.json 缺少有效属性 ${key}，已使用默认值 ${stats[key]}。`);
      }
    }
    return stats;
  }

  private static readEvents(raw: unknown, warnings: string[]): StoryEvent[] {
    if (!Array.isArray(raw)) {
      warnings.push('events.json 未配置或不是数组，已使用内置事件。');
      return DemoData.events.map((event) => ({ ...event, options: event.options.map((option) => ({ ...option })) }));
    }

    const events: StoryEvent[] = [];
    const ids = new Set<string>();

    raw.forEach((item, index) => {
      if (!this.isRecord(item)) {
        warnings.push(`events.json 第 ${index + 1} 项不是对象，已跳过。`);
        return;
      }

      const id = this.readString(item.id);
      const title = this.readString(item.title);
      const text = this.readString(item.text);
      const options = this.readOptions(item.options, id || `#${index + 1}`, warnings);

      if (!id || !title || !text || options.length === 0) {
        warnings.push(`events.json 第 ${index + 1} 项缺少 id/title/text/options，已跳过。`);
        return;
      }

      if (ids.has(id)) {
        warnings.push(`events.json 存在重复事件 id: ${id}，后出现的项已跳过。`);
        return;
      }

      ids.add(id);
      events.push({
        id,
        title,
        text,
        artKey: this.readString(item.artKey),
        options,
        weight: this.readPositiveNumber(item.weight),
        tags: this.readStringArray(item.tags),
      });
    });

    if (events.length === 0) {
      warnings.push('events.json 没有有效事件，已使用内置事件。');
      return DemoData.events;
    }

    return events;
  }

  private static readOptions(raw: unknown, eventId: string, warnings: string[]): EventOption[] {
    if (!Array.isArray(raw)) {
      warnings.push(`事件 ${eventId} 的 options 不是数组。`);
      return [];
    }

    return raw.flatMap((item, index) => {
      if (!this.isRecord(item)) {
        warnings.push(`事件 ${eventId} 的第 ${index + 1} 个选项不是对象，已跳过。`);
        return [];
      }

      const id = this.readString(item.id);
      const text = this.readString(item.text);
      if (!id || !text) {
        warnings.push(`事件 ${eventId} 的第 ${index + 1} 个选项缺少 id/text，已跳过。`);
        return [];
      }

      return [{
        id,
        text,
        delta: this.readDelta(item.delta, warnings, `事件 ${eventId} 选项 ${id}`),
        next: this.readString(item.next),
        randomPool: this.readString(item.randomPool),
        condition: this.readString(item.condition),
      }];
    });
  }

  private static readDelta(raw: unknown, warnings: string[], scope: string): Partial<StatMap> | undefined {
    if (raw === undefined) {
      return undefined;
    }
    if (!this.isRecord(raw)) {
      warnings.push(`${scope} 的 delta 不是对象，已忽略。`);
      return undefined;
    }

    const delta: Partial<StatMap> = {};
    for (const key of STAT_KEYS) {
      const value = raw[key];
      if (value === undefined) {
        continue;
      }
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        warnings.push(`${scope} 的 delta.${key} 不是数字，已忽略。`);
        continue;
      }
      delta[key] = Math.round(value);
    }
    return delta;
  }

  private static readEndings(raw: unknown, warnings: string[]): EndingRule[] {
    if (!Array.isArray(raw)) {
      warnings.push('endings.json 未配置或不是数组，已使用内置结局。');
      return DemoData.endings.map((ending) => ({ ...ending }));
    }

    const endings = raw.flatMap((item, index) => {
      if (!this.isRecord(item)) {
        warnings.push(`endings.json 第 ${index + 1} 项不是对象，已跳过。`);
        return [];
      }

      const id = this.readString(item.id);
      const title = this.readString(item.title);
      const text = this.readString(item.text);
      const condition = this.readString(item.condition);
      const rank = this.readString(item.rank);

      if (!id || !title || !text || !condition || !rank) {
        warnings.push(`endings.json 第 ${index + 1} 项缺少 id/title/text/condition/rank，已跳过。`);
        return [];
      }

      return [{ id, title, text, condition, rank, artKey: this.readString(item.artKey) }];
    });

    if (endings.length === 0) {
      warnings.push('endings.json 没有有效结局，已使用内置结局。');
      return DemoData.endings;
    }

    return endings;
  }

  private static readArt(raw: unknown, warnings: string[]): ArtConfig {
    if (!this.isRecord(raw) || !Array.isArray(raw.entries)) {
      warnings.push('art_config.json 未配置或格式无效，已使用内置视觉配置。');
      return DemoData.art;
    }

    const entries: ArtEntry[] = [];
    const keys = new Set<string>();

    raw.entries.forEach((item, index) => {
      if (!this.isRecord(item)) {
        warnings.push(`art_config.json 第 ${index + 1} 项不是对象，已跳过。`);
        return;
      }

      const entry = this.readArtEntry(item, index, warnings);
      if (!entry) {
        return;
      }

      if (keys.has(entry.key)) {
        warnings.push(`art_config.json 存在重复 key: ${entry.key}，后出现的项已跳过。`);
        return;
      }

      keys.add(entry.key);
      entries.push(entry);
    });

    if (entries.length === 0) {
      warnings.push('art_config.json 没有有效视觉项，已使用内置视觉配置。');
      return DemoData.art;
    }

    return {
      defaultArtKey: this.readString(raw.defaultArtKey) || entries[0].key,
      endingArtKey: this.readString(raw.endingArtKey) || entries[0].key,
      entries,
    };
  }

  private static readArtEntry(item: Record<string, unknown>, index: number, warnings: string[]): ArtEntry | null {
    const key = this.readString(item.key);
    const name = this.readString(item.name);
    const path = this.readString(item.path);
    const mood = this.readString(item.mood);
    const primaryColor = this.readString(item.primaryColor);
    const accentColor = this.readString(item.accentColor);

    if (!key || !name || !path || !mood || !primaryColor || !accentColor) {
      warnings.push(`art_config.json 第 ${index + 1} 项缺少 key/name/path/mood/primaryColor/accentColor，已跳过。`);
      return null;
    }

    return {
      key,
      name,
      path,
      mood,
      primaryColor: COLOR_PATTERN.test(primaryColor) ? primaryColor : '#f4efe4',
      accentColor: COLOR_PATTERN.test(accentColor) ? accentColor : '#4f6370',
    };
  }

  private static validateReferences(data: GameDataBundle, warnings: string[]): void {
    const eventIds = new Set(data.events.map((event) => event.id));
    const artKeys = new Set(data.art.entries.map((entry) => entry.key));

    data.events.forEach((event) => {
      if (event.artKey && !artKeys.has(event.artKey)) {
        warnings.push(`事件 ${event.id} 引用了不存在的 artKey: ${event.artKey}。`);
      }

      event.options.forEach((option) => {
        if (option.next && option.next !== 'ending' && !eventIds.has(option.next)) {
          warnings.push(`事件 ${event.id} 的选项 ${option.id} 跳转到不存在的事件: ${option.next}。`);
        }
        if (!option.next && !option.randomPool) {
          warnings.push(`事件 ${event.id} 的选项 ${option.id} 未配置 next 或 randomPool。`);
        }
      });
    });

    data.endings.forEach((ending) => {
      if (ending.artKey && !artKeys.has(ending.artKey)) {
        warnings.push(`结局 ${ending.id} 引用了不存在的 artKey: ${ending.artKey}。`);
      }
    });

    if (!artKeys.has(data.art.defaultArtKey)) {
      warnings.push(`art_config.json 的 defaultArtKey 不存在: ${data.art.defaultArtKey}。`);
      data.art.defaultArtKey = data.art.entries[0]?.key ?? DemoData.art.defaultArtKey;
    }

    if (!artKeys.has(data.art.endingArtKey)) {
      warnings.push(`art_config.json 的 endingArtKey 不存在: ${data.art.endingArtKey}。`);
      data.art.endingArtKey = data.art.defaultArtKey;
    }
  }

  private static readString(raw: unknown): string | undefined {
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : undefined;
  }

  private static readStringArray(raw: unknown): string[] | undefined {
    if (!Array.isArray(raw)) {
      return undefined;
    }
    const values = raw.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
    return values.length > 0 ? values : undefined;
  }

  private static readPositiveNumber(raw: unknown): number | undefined {
    return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : undefined;
  }

  private static isRecord(raw: unknown): raw is Record<string, unknown> {
    return typeof raw === 'object' && raw !== null && !Array.isArray(raw);
  }

  private static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}
