import { Component } from '@angular/core';
import { Section } from './section/section';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [Section, Sidebar],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}
