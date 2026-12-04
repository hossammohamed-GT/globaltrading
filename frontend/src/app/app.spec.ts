import { TestBed } from '@angular/core/testing';
import { App } from './app';

// The DOM test environment uses the no-animation fallback.
describe('App homepage shell', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the brand destination and the replay control', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.brand')?.getAttribute('aria-label')).toBe('Global Trading — home');
    expect(element.querySelector('h1')?.textContent).toContain('Spaces that');
    expect(element.querySelector('.replay')?.textContent).toContain('Replay introduction');
  });

  it('restores the selected theme and switches without a backend', async () => {
    localStorage.setItem('gt-theme', 'dark');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const control: HTMLButtonElement = fixture.nativeElement.querySelector('.theme-switch');
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(control.getAttribute('aria-label')).toBe('Switch to light mode');
    control.click();
    await fixture.whenStable();
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem('gt-theme')).toBe('light');
  });

  it('keeps the prototype local and avoids transaction controls', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('form[action]')).toBeNull();
    expect(fixture.nativeElement.querySelector('input[type=password], input[name=card]')).toBeNull();
    expect(fixture.nativeElement.querySelector('iframe, canvas, video, audio')).toBeNull();
  });
});
