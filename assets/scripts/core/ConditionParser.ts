import { GameSnapshot, StatMap } from '../config/GameTypes';

type CompareOp = '>=' | '<=' | '==' | '!=' | '>' | '<';

const COMPARE_PATTERN = /^([a-zA-Z_][\w]*)\s*(>=|<=|==|!=|>|<)\s*(-?\d+(?:\.\d+)?|"[^"]*"|'[^']*')$/;

export class ConditionParser {
  static evaluate(condition: string | undefined, snapshot: GameSnapshot): boolean {
    if (!condition || condition.trim().length === 0) {
      return true;
    }

    const clauses = condition.split(/\s*&&\s*/);
    return clauses.every((clause) => this.evaluateClause(clause.trim(), snapshot));
  }

  private static evaluateClause(clause: string, snapshot: GameSnapshot): boolean {
    const match = clause.match(COMPARE_PATTERN);
    if (!match) {
      console.warn(`[ConditionParser] Unsupported condition: ${clause}`);
      return false;
    }

    const [, key, op, rawExpected] = match;
    const actual = this.readValue(key, snapshot);
    const expected = this.parseExpected(rawExpected);

    return this.compare(actual, expected, op as CompareOp);
  }

  private static readValue(key: string, snapshot: GameSnapshot): number | string | undefined {
    if (key === 'age') {
      return snapshot.age;
    }
    if (key === 'eventId') {
      return snapshot.eventId;
    }
    return snapshot.stats[key as keyof StatMap];
  }

  private static parseExpected(raw: string): number | string {
    if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
      return raw.slice(1, -1);
    }
    return Number(raw);
  }

  private static compare(actual: number | string | undefined, expected: number | string, op: CompareOp): boolean {
    if (actual === undefined) {
      return false;
    }

    switch (op) {
      case '>=':
        return Number(actual) >= Number(expected);
      case '<=':
        return Number(actual) <= Number(expected);
      case '>':
        return Number(actual) > Number(expected);
      case '<':
        return Number(actual) < Number(expected);
      case '==':
        return actual === expected;
      case '!=':
        return actual !== expected;
      default:
        return false;
    }
  }
}

