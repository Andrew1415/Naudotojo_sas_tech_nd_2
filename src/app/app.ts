import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService } from './notes.service';

@Component({
  imports: [FormsModule, DatePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly notesService = inject(NotesService);

  protected readonly notes = this.notesService.notes;
  protected readonly title = signal('');
  protected readonly text = signal('');
  protected readonly canAdd = computed(
    () => this.title().trim().length > 0 || this.text().trim().length > 0,
  );

  protected add(): void {
    if (!this.canAdd()) return;
    this.notesService.add(this.title(), this.text());
    this.title.set('');
    this.text.set('');
  }

  protected remove(id: string): void {
    this.notesService.remove(id);
  }
}
