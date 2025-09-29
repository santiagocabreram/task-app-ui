import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from './Services/task.service';
import { Task } from './interfaces/task'; 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{

  taskList: Task[] = [];
  taskForm: FormGroup;

  constructor(private taskService: TaskService, private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  getTasks() {
    this.taskService.getList().subscribe({
      next: (data) => {
        this.taskList = data;
      },
      error: (err) => {
        console.error('Error fetching tasks:', err);
      }
    });
  }

  ngOnInit(): void {
    this.getTasks();
  }

  addTask() {
    const request : Task = {
      taskId: 0,
      name: this.taskForm.value.name,
  }
      this.taskService.add(request).subscribe({
      next: (data) => {
        this.taskList.push(data);
        this.taskForm.patchValue({
          name: ''
        })
      },
      error: (err) => {
        console.error('Error adding tasks:', err);
      }
    });
  }

  deleteTask(task : Task) {
    this.taskService.delete(task.taskId).subscribe({
      next: (data) => {
        const newTaskList = this.taskList.filter(item => item.taskId != task.taskId);
        this.taskList = newTaskList;
      },
      error: (err) => {
        console.error('Error deleting task:', err);
      }
    });
  }

}
