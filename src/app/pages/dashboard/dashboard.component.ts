import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink,FooterComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  user = {
    name: 'Sneha Sharma',
    avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  };

  enrolledCourses: any[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.enrolledCourses = this.courseService.getEnrolledCourses();
  }

  continueCourse(courseId: number) {
    console.log('Continuing course:', courseId);
  }
}
