import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-page-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './employee-page-layout.component.html',
  styleUrl: './employee-page-layout.component.scss'
})
export class EmployeePageLayoutComponent {

}