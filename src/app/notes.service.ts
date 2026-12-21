import { Injectable, effect, signal } from '@angular/core';

export interface Note {
  id: string;
  title: string;
  text: string;
  createdAt: number;
}

const STORAGE_KEY = 'notebook.notes';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private readonly _notes = signal<Note[]>(this.load());
  readonly notes = this._notes.asReadonly();

  constructor() {
    // Kiekvieną kartą pasikeitus sąrašui – išsaugome į localStorage
    effect(() => this.save(this._notes()));
  }

  add(title: string, text: string): void {
    const note: Note = {
      id: crypto.randomUUID(),
      title: title.trim(),
      text: text.trim(),
      createdAt: Date.now(),
    };
    this._notes.update((notes) => [note, ...notes]);
  }

  remove(id: string): void {
    this._notes.update((notes) => notes.filter((n) => n.id !== id));
  }

  private load(): Note[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private save(notes: Note[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // localStorage nepasiekiamas (pvz. privatus režimas) – ignoruojame
    }
  }
}
