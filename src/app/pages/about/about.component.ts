import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule,FooterComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {

  instructors = [
    {
      name: 'Alex Brown',
      role: 'Python Instructor',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      name: 'Sarah White',
      role: 'Angular Expert',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      name: 'Chris Lee',
      role: 'Data Science Mentor',
      image: 'https://randomuser.me/api/portraits/men/50.jpg'
    },
    {
      name: 'Emily Johnson',
      role: 'UI/UX Designer',
      image: 'https://randomuser.me/api/portraits/women/68.jpg'
    }
  ];

}
