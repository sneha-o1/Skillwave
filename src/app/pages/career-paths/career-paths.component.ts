import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-career-paths',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink, FooterComponent],
  templateUrl: './career-paths.component.html',
  styleUrls: ['./career-paths.component.css']
})
export class CareerPathsComponent {
  careerPaths = [
    {
      id: 1,
      title: 'Full Stack Developer',
      desc: 'Master both frontend and backend with HTML, CSS, JavaScript, Angular, Node.js, and MongoDB.',
      image: 'https://cdn-icons-png.flaticon.com/512/906/906324.png',
      level: 'Intermediate',
      duration: '6 Months'
    },
    {
      id: 2,
      title: 'Data Scientist',
      desc: 'Learn Python, Pandas, Machine Learning, and Data Visualization to make data-driven decisions.',
      image: 'https://cdn-icons-png.flaticon.com/512/2103/2103805.png',
      level: 'Advanced',
      duration: '8 Months'
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      desc: 'Build user-friendly interfaces with Figma, Adobe XD, usability testing, and design principles.',
      image: 'https://cdn-icons-png.flaticon.com/512/868/868786.png',
      level: 'Beginner',
      duration: '4 Months'
    },
    {
      id: 4,
      title: 'AI Engineer',
      desc: 'Dive into Artificial Intelligence, Deep Learning, and model deployment using TensorFlow.',
      image: 'https://cdn-icons-png.flaticon.com/512/4712/4712103.png',
      level: 'Advanced',
      duration: '7 Months'
    }
  ];
}
