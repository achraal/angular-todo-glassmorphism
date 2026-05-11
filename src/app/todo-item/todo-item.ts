import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../todo.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <li
      class="group flex items-center justify-between p-4 bg-white/40 hover:bg-white/60 border border-white/20 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md"
    >
      <div class="flex items-center gap-4 cursor-pointer" (click)="toggle.emit()">
        <div
          [class.task-checkbox-checked]="todo.completed"
          class="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center transition-all"
        >
          <span *ngIf="todo.completed" class="material-symbols-outlined text-white text-xs"
            >check</span
          >
        </div>

        <span
          [class.line-through]="todo.completed"
          [class.opacity-50]="todo.completed"
          class="text-gray-800 font-medium"
        >
          {{ todo.title }}
        </span>
      </div>

      <button
        (click)="delete.emit()"
        class="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded-lg text-red-500 transition-all"
      >
        <span class="material-symbols-outlined text-xl">delete</span>
      </button>
    </li>
  `,
  styles: [
    `
      .item-card {
        display: flex;
        align-items: center;
        background: white;
        margin-bottom: 12px;
        padding: 14px;
        border-radius: 16px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
        border: 1px solid #f7fafc;
      }
      .item-card:hover {
        transform: translateX(8px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      }
      .checkbox {
        width: 24px;
        height: 24px;
        border: 2px solid #cbd5e0;
        border-radius: 8px;
        margin-right: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
      }
      .completed .checkbox {
        background: #48bb78;
        border-color: #48bb78;
      }
      .text {
        flex: 1;
        font-size: 1rem;
        color: #4a5568;
        transition: all 0.3s;
      }
      .completed .text {
        text-decoration: line-through;
        color: #a0aec0;
      }
      .del-btn {
        opacity: 0;
        background: #fff5f5;
        color: #f56565;
        border: none;
        padding: 8px;
        border-radius: 8px;
        cursor: pointer;
        transition: 0.2s;
      }
      .item-card:hover .del-btn {
        opacity: 1;
      }
      .del-btn:hover {
        background: #feb2b2;
        color: #fff;
      }
    `,
  ],
})
export class TodoItemComponent {
  @Input({ required: true }) todo!: Todo;
  @Output() toggle = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
}
