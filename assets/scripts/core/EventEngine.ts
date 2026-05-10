import { ConditionParser } from './ConditionParser';
import { EventOption, GameSnapshot, StoryEvent } from '../config/GameTypes';

export class EventEngine {
  private readonly eventMap = new Map<string, StoryEvent>();

  constructor(events: StoryEvent[]) {
    events.forEach((event) => this.eventMap.set(event.id, event));
  }

  getEvent(eventId: string): StoryEvent | undefined {
    return this.eventMap.get(eventId);
  }

  getAvailableOptions(event: StoryEvent, snapshot: GameSnapshot): EventOption[] {
    return event.options.filter((option) => ConditionParser.evaluate(option.condition, snapshot));
  }

  resolveNextEvent(option: EventOption): string {
    if (option.randomPool) {
      return this.pickFromPool(option.randomPool);
    }
    return option.next ?? '';
  }

  private pickFromPool(tag: string): string {
    const candidates = Array.from(this.eventMap.values()).filter((event) => event.tags?.includes(tag));
    const totalWeight = candidates.reduce((sum, event) => sum + (event.weight ?? 1), 0);
    let cursor = Math.random() * totalWeight;

    for (const event of candidates) {
      cursor -= event.weight ?? 1;
      if (cursor <= 0) {
        return event.id;
      }
    }

    return candidates[0]?.id ?? '';
  }
}

