import { describe, expect, it } from 'vitest';
import { extractChecklist } from '@/lib/checklist';

describe('extractChecklist', () => {
  it('takes items only from a steps or documents section', () => {
    const body =
      '## Intro\n\n- not this\n- nor this\n\n## Steps\n\n1. **Book** a visit.\n2. Bring [your ID](https://x.test).\n\n## More\n\n- later\n- later two\n';
    expect(extractChecklist(body)).toEqual(['Book a visit.', 'Bring your ID.']);
  });
  it('returns nothing when no section matches', () => {
    expect(extractChecklist('## Intro\n\n- a\n- b\n')).toEqual([]);
  });
});
