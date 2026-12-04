import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Theme } from './theme';

describe('Theme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset['theme'] = 'light';
    TestBed.configureTestingModule({});
  });

  afterEach(() => vi.restoreAllMocks());

  it('prefers a valid saved choice', () => {
    localStorage.setItem('gt-theme', 'dark');
    expect(TestBed.inject(Theme).mode()).toBe('dark');
  });

  it('ignores an invalid saved choice', () => {
    localStorage.setItem('gt-theme', 'other');
    expect(TestBed.inject(Theme).mode()).toBe('light');
  });

  it('switches even when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Blocked'); });
    const theme = TestBed.inject(Theme);
    expect(() => theme.toggle()).not.toThrow();
    expect(theme.mode()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });
});
