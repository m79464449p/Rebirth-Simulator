System.register(["__unresolved_0", "cc"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, _crd, DemoData;

  function _reportPossibleCrUseOfGameDataBundle(extras) {
    _reporterNs.report("GameDataBundle", "./GameTypes", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a928dtHC0hMS77+eqekebJe", "DemoData", undefined);

      _export("DemoData", DemoData = {
        initStats: {
          life: 1,
          wealth: 30,
          wisdom: 20,
          charm: 20,
          health: 70
        },
        events: [{
          id: 'birth',
          title: '第 1 岁：重新开始',
          text: '你睁开眼，发现自己回到了人生最初的岔路口。家里条件普通，但这一次你还带着一点模糊的记忆。',
          artKey: 'birth',
          options: [{
            id: 'observe',
            text: '安静观察这个世界',
            delta: {
              wisdom: 8,
              health: 2
            },
            next: 'childhood'
          }, {
            id: 'smile',
            text: '努力讨大家喜欢',
            delta: {
              charm: 8,
              wealth: 2
            },
            next: 'childhood'
          }]
        }, {
          id: 'childhood',
          title: '第 8 岁：童年选择',
          text: '小学生活开始变得具体。你可以把放学后的时间投入学习、社交，或者偷偷做点小买卖。',
          artKey: 'childhood',
          options: [{
            id: 'study',
            text: '认真学习，打牢基础',
            delta: {
              wisdom: 14,
              health: -4
            },
            next: 'teenage'
          }, {
            id: 'friends',
            text: '广交朋友，练习表达',
            delta: {
              charm: 12,
              wisdom: 3
            },
            next: 'teenage'
          }, {
            id: 'trade',
            text: '倒卖贴纸，赚第一桶金',
            delta: {
              wealth: 16,
              charm: 2
            },
            next: 'teenage'
          }]
        }, {
          id: 'teenage',
          title: '第 18 岁：成人门槛',
          text: '高考、工作、创业的影子同时出现。你必须决定第一段成年人生的重心。',
          artKey: 'teenage',
          options: [{
            id: 'university',
            text: '冲刺大学',
            delta: {
              wisdom: 18,
              wealth: -8,
              health: -6
            },
            next: 'career'
          }, {
            id: 'work',
            text: '早点工作攒钱',
            delta: {
              wealth: 20,
              wisdom: 4,
              health: -8
            },
            next: 'career'
          }, {
            id: 'risk',
            text: '孤注一掷创业',
            delta: {
              wealth: -12,
              wisdom: 8,
              charm: 6,
              health: -10
            },
            randomPool: 'riskEvents'
          }]
        }, {
          id: 'risk_success',
          title: '第 22 岁：冒险成功',
          text: '你的小项目意外跑通，虽然每天都很累，但账户余额第一次让你觉得命运有了松动。',
          artKey: 'risk_success',
          weight: 4,
          tags: ['riskEvents'],
          options: [{
            id: 'scale',
            text: '扩大规模',
            delta: {
              wealth: 30,
              wisdom: 6,
              health: -10
            },
            next: 'career'
          }]
        }, {
          id: 'risk_fail',
          title: '第 22 岁：冒险失败',
          text: '合伙人撤退，账面资金见底。你没有输掉全部人生，但确实要从低处重新整理。',
          artKey: 'risk_fail',
          weight: 6,
          tags: ['riskEvents'],
          options: [{
            id: 'recover',
            text: '复盘失败，先找工作',
            delta: {
              wealth: -10,
              wisdom: 10,
              health: -4
            },
            next: 'career'
          }]
        }, {
          id: 'career',
          title: '第 30 岁：人生中盘',
          text: '你逐渐拥有稳定的社会身份。接下来，是追逐更大的财富，还是照看自己的身心？',
          artKey: 'career',
          options: [{
            id: 'ambition',
            text: '全力冲事业',
            delta: {
              wealth: 28,
              wisdom: 8,
              health: -18
            },
            next: 'final'
          }, {
            id: 'balance',
            text: '保持节奏，认真生活',
            delta: {
              health: 16,
              charm: 8,
              wealth: 8
            },
            next: 'final'
          }]
        }, {
          id: 'final',
          title: '第 60 岁：回望',
          text: '你站在这一世的傍晚，回看一路上的选择。也许不是完美人生，但它确实属于你。',
          artKey: 'final',
          options: [{
            id: 'finish',
            text: '查看这一世结算',
            next: 'ending'
          }]
        }],
        endings: [{
          id: 'death_health',
          title: '过劳人生',
          text: '你的身体过早透支，这一世被迫提前收束。',
          condition: 'health <= 0',
          rank: 'D',
          artKey: 'ending'
        }, {
          id: 'legend',
          title: '人间传奇',
          text: '财富、智慧、魅力与健康都被你经营到高位，这一世足够耀眼。',
          condition: 'eventId == "ending" && wealth >= 80 && wisdom >= 60 && charm >= 40 && health >= 40',
          rank: 'S',
          artKey: 'ending'
        }, {
          id: 'scholar',
          title: '清醒的一生',
          text: '你未必拥有最多财富，但智慧让你不断做出更稳的选择。',
          condition: 'eventId == "ending" && wisdom >= 60',
          rank: 'A',
          artKey: 'ending'
        }, {
          id: 'ordinary',
          title: '普通但完整',
          text: '这一世没有惊天动地，却也留下了自己的重量。',
          condition: 'eventId == "ending"',
          rank: 'B',
          artKey: 'ending'
        }],
        art: {
          defaultArtKey: 'birth',
          endingArtKey: 'ending',
          entries: [{
            key: 'birth',
            name: '初生晨光',
            path: 'assets/art/backgrounds/birth.svg',
            mood: '温暖、重新开始、希望',
            primaryColor: '#f8d7a8',
            accentColor: '#6f956c'
          }, {
            key: 'childhood',
            name: '童年校园',
            path: 'assets/art/backgrounds/childhood.svg',
            mood: '轻松、探索、成长',
            primaryColor: '#e7f0ef',
            accentColor: '#cc7f5d'
          }, {
            key: 'teenage',
            name: '成人门槛',
            path: 'assets/art/backgrounds/teenage.svg',
            mood: '选择、压力、方向',
            primaryColor: '#d8e8f2',
            accentColor: '#395f75'
          }, {
            key: 'risk_success',
            name: '冒险成功',
            path: 'assets/art/backgrounds/risk_success.svg',
            mood: '突破、兴奋、上升',
            primaryColor: '#e6eef4',
            accentColor: '#4f9f72'
          }, {
            key: 'risk_fail',
            name: '冒险失败',
            path: 'assets/art/backgrounds/risk_fail.svg',
            mood: '挫败、复盘、低谷',
            primaryColor: '#efe9df',
            accentColor: '#c65b55'
          }, {
            key: 'career',
            name: '人生中盘',
            path: 'assets/art/backgrounds/career.svg',
            mood: '稳定、权衡、责任',
            primaryColor: '#e8edf0',
            accentColor: '#7f5b48'
          }, {
            key: 'final',
            name: '晚年回望',
            path: 'assets/art/backgrounds/final.svg',
            mood: '回望、沉静、总结',
            primaryColor: '#e8c183',
            accentColor: '#536b66'
          }, {
            key: 'ending',
            name: '结算海报',
            path: 'assets/art/posters/ending.svg',
            mood: '评价、纪念、分享',
            primaryColor: '#f4efe4',
            accentColor: '#f0c76f'
          }]
        }
      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ffcddefba2121cf216cfc3cd49249cdd0aeaa89a.js.map