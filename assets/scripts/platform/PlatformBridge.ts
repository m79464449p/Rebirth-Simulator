export class PlatformBridge {
  static showRewardedVideoAd(onReward: () => void): void {
    console.log('[PlatformBridge] Rewarded video is not wired yet, grant reward in demo mode.');
    onReward();
  }

  static share(title: string, query = ''): void {
    console.log(`[PlatformBridge] Share: ${title}`, query);
  }
}

