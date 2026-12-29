import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h3>ประวัติการคำนวณ</h3>
      <p *ngIf="items.length === 0">ยังไม่มีประวัติการคำนวณ</p>
      <ul *ngIf="items.length > 0">
        <li *ngFor="let entry of items">{{ entry }}</li>
      </ul>
    </div>
  `,
})
export class HistoryListComponent {
  @Input() items: string[] = [];
}