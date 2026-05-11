import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Todo } from './todo.model';
import { TodoInputComponent } from './todo-input/todo-input';
import { TodoItemComponent } from './todo-item/todo-item';

@Component({
  selector: 'app-root',
  standalone: true,
  // On garde RouterOutlet dans les imports pour calmer le warning,
  // mais on ajoute surtout tes composants
  imports: [CommonModule, RouterOutlet, TodoInputComponent, TodoItemComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  // <--- IL FAUT QUE CE NOM SOIT "App" car ton erreur dit "type App"
  todos: Todo[] = [];

  addTodo(titleFromChild: string) {
    this.todos.push({
      id: Date.now(),
      title: titleFromChild,
      completed: false,
    });
  }

  removeTodo(id: number) {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  toggleTodo(todo: Todo) {
    todo.completed = !todo.completed;
  }
}
