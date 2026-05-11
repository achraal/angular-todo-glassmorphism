import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  imports: [FormsModule],
  // 1. Utilise impérativement les BACKTICKS ` (AltGr + 7) pour le template
  // 2. Ne mets JAMAIS le HTML en dehors de la propriété 'template'
  template: `
    <div
      class="flex items-center gap-2 bg-white/50 rounded-full p-1 pr-2 border border-white/30 shadow-inner"
    >
      <input
        [(ngModel)]="title"
        class="bg-transparent border-none focus:ring-0 flex-grow px-4 py-2 text-gray-700 placeholder:text-gray-400"
        placeholder="Ajouter une nouvelle tâche..."
        type="text"
        (keyup.enter)="sendTodo()"
      />
      <button
        (click)="sendTodo()"
        class="accent-gradient w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition-all"
      >
        <span class="material-symbols-outlined">add</span>
      </button>
    </div>
  `,
  styles: [
    `
      .input-wrapper {
        display: flex;
        background: #edf2f7;
        padding: 6px;
        border-radius: 14px;
        transition: all 0.3s ease;
        border: 2px solid transparent;
      }
      .input-wrapper:focus-within {
        background: #fff;
        border-color: #667eea;
        box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
      }
      input {
        flex: 1;
        border: none;
        background: transparent;
        padding: 12px 15px;
        outline: none;
        font-size: 1rem;
        color: #2d3748;
      }
      button {
        background: #667eea;
        color: white;
        border: none;
        width: 45px;
        height: 45px;
        border-radius: 10px;
        cursor: pointer;
        font-size: 1.5rem;
        transition: transform 0.2s;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      button:hover {
        transform: scale(1.05);
        background: #5a67d8;
      }
      button:active {
        transform: scale(0.95);
      }
    `,
  ],
})
export class TodoInputComponent {
  title: string = '';
  @Output() onAdd = new EventEmitter<string>();

  sendTodo() {
    if (this.title.trim()) {
      this.onAdd.emit(this.title);
      this.title = ''; // On vide le champ après l'ajout
    }
  }
}
