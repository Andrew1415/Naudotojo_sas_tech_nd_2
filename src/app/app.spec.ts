import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Užrašinė');
  });

  it('should add a note, save it to localStorage and delete it', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const input = el.querySelector('input') as HTMLInputElement;
    const textarea = el.querySelector('textarea') as HTMLTextAreaElement;
    input.value = 'Pirkiniai';
    input.dispatchEvent(new Event('input'));
    textarea.value = 'Pienas, duona';
    textarea.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    (el.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el.querySelectorAll('.note').length).toBe(1);
    expect(el.querySelector('.note h2')?.textContent).toContain('Pirkiniai');
    const stored = JSON.parse(localStorage.getItem('notebook.notes') ?? '[]');
    expect(stored[0].text).toBe('Pienas, duona');

    (el.querySelector('.delete') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(el.querySelectorAll('.note').length).toBe(0);
    expect(JSON.parse(localStorage.getItem('notebook.notes') ?? '[]')).toEqual([]);
  });
});
