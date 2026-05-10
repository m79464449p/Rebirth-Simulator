import { ConditionParser } from './ConditionParser';
import { EndingRule, EventOption, GameSnapshot, StatKey, StatMap } from '../config/GameTypes';

const STAT_KEYS: StatKey[] = ['life', 'wealth', 'wisdom', 'charm', 'health'];

export class StateManager {
  private snapshot: GameSnapshot;

  constructor(initStats: StatMap) {
    this.snapshot = {
      stats: this.cloneStats(initStats),
      eventId: 'birth',
      age: 1,
      history: [],
    };
  }

  getSnapshot(): GameSnapshot {
    return {
      ...this.snapshot,
      stats: this.cloneStats(this.snapshot.stats),
      history: [...this.snapshot.history],
    };
  }

  load(snapshot: GameSnapshot): void {
    this.snapshot = {
      ...snapshot,
      stats: this.cloneStats(snapshot.stats),
      history: [...snapshot.history],
    };
  }

  restart(initStats: StatMap): GameSnapshot {
    this.snapshot = {
      stats: this.cloneStats(initStats),
      eventId: 'birth',
      age: 1,
      history: [],
    };
    return this.getSnapshot();
  }

  applyOption(option: EventOption, nextEventId: string): GameSnapshot {
    for (const key of STAT_KEYS) {
      const delta = option.delta?.[key] ?? 0;
      this.snapshot.stats[key] = this.clamp(this.snapshot.stats[key] + delta, 0, 100);
    }

    this.snapshot.eventId = nextEventId;
    this.snapshot.age = this.resolveAge(nextEventId, this.snapshot.age);
    this.snapshot.history.push(option.id);
    return this.getSnapshot();
  }

  resolveEnding(endings: EndingRule[]): EndingRule | undefined {
    const found = endings.find((ending) => ConditionParser.evaluate(ending.condition, this.snapshot));
    this.snapshot.endingId = found?.id;
    return found;
  }

  private resolveAge(eventId: string, fallback: number): number {
    const match = eventId.match(/(\d+)/);
    if (match) {
      return Number(match[1]);
    }

    const ageByEvent: Record<string, number> = {
      birth: 1,
      childhood: 8,
      teenage: 18,
      risk_success: 22,
      risk_fail: 22,
      career: 30,
      final: 60,
      ending: 60,
    };

    return ageByEvent[eventId] ?? fallback + 1;
  }

  private cloneStats(stats: StatMap): StatMap {
    return { ...stats };
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}

