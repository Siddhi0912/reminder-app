import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval } from 'rxjs';

interface Reminder {
  text: string;
  time: Date;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  liveTime = new Date();
  fastMode = false;

  reminderText = '';
  reminderTime = '';
  reminders: Reminder[] = [];

  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    interval(1000)
      .pipe()
      .subscribe(() => {
        this.liveTime = new Date(
          this.liveTime.getTime() + (this.fastMode ? 60000 : 1000)
        );
        this.checkReminders();
      });
  }

  toggleFastTime() {
    this.fastMode = !this.fastMode;
  }

  addReminder() {
    if (!this.reminderText || !this.reminderTime) return;

    this.reminders.push({
      text: this.reminderText,
      time: new Date(this.reminderTime),
      completed: false
    });

    this.reminderText = '';
    this.reminderTime = '';
  }

  private checkReminders() {
    for (const r of this.reminders) {
      if (!r.completed && this.liveTime >= r.time) {
        r.completed = true;
      }
    }
  }
}
