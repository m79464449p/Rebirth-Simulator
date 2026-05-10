import { _decorator, Component, JsonAsset } from 'cc';
import { DemoData } from '../config/DemoData';
import { GameDataLoader } from '../config/GameDataLoader';
import { ArtEntry, EndingRule, EventOption, GameDataBundle, GameSnapshot, StoryEvent } from '../config/GameTypes';
import { EventEngine } from './EventEngine';
import { StateManager } from './StateManager';
import { SaveSystem } from '../storage/SaveSystem';

const { ccclass, property } = _decorator;

@ccclass('GameController')
export class GameController extends Component {
  @property(JsonAsset)
  initStatsJson: JsonAsset | null = null;

  @property(JsonAsset)
  eventsJson: JsonAsset | null = null;

  @property(JsonAsset)
  endingsJson: JsonAsset | null = null;

  @property(JsonAsset)
  artConfigJson: JsonAsset | null = null;

  private data: GameDataBundle = DemoData;
  private eventEngine: EventEngine = new EventEngine(DemoData.events);
  private stateManager: StateManager = new StateManager(DemoData.initStats);

  onLoad(): void {
    this.loadData();
    this.eventEngine = new EventEngine(this.data.events);
    this.stateManager = new StateManager(this.data.initStats);

    const saved = SaveSystem.load();
    if (saved) {
      this.stateManager.load(saved);
    }
  }

  getSnapshot(): GameSnapshot {
    return this.stateManager.getSnapshot();
  }

  getCurrentEvent(): StoryEvent | undefined {
    return this.eventEngine.getEvent(this.getSnapshot().eventId);
  }

  getArtEntry(artKey?: string): ArtEntry {
    const key = artKey ?? this.getCurrentEvent()?.artKey ?? this.data.art.defaultArtKey;
    return this.data.art.entries.find((entry) => entry.key === key)
      ?? this.data.art.entries.find((entry) => entry.key === this.data.art.defaultArtKey)
      ?? DemoData.art.entries[0];
  }

  getCurrentEnding(): EndingRule | undefined {
    return this.stateManager.resolveEnding(this.data.endings);
  }

  getAvailableOptions(): EventOption[] {
    const event = this.getCurrentEvent();
    if (!event) {
      return [];
    }
    return this.eventEngine.getAvailableOptions(event, this.getSnapshot());
  }

  choose(option: EventOption): EndingRule | undefined {
    const nextEventId = this.eventEngine.resolveNextEvent(option);
    const snapshot = this.stateManager.applyOption(option, nextEventId);
    SaveSystem.save(snapshot);
    return this.stateManager.resolveEnding(this.data.endings);
  }

  restart(): void {
    SaveSystem.clear();
    const snapshot = this.stateManager.restart(this.data.initStats);
    SaveSystem.save(snapshot);
  }

  private loadData(): void {
    const result = GameDataLoader.load({
      initStats: this.initStatsJson?.json,
      events: this.eventsJson?.json,
      endings: this.endingsJson?.json,
      art: this.artConfigJson?.json,
    });

    this.data = result.data;
    result.warnings.forEach((warning) => console.warn(`[GameDataLoader] ${warning}`));
  }
}
