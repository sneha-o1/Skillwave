import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { CourseService } from '../services/course.service';
import { FormsModule } from '@angular/forms';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink, FormsModule, MatProgressBarModule],
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.css']
})
export class MyCoursesComponent implements OnInit {
  enrolledCourses: any[] = [];

  constructor(private courseService: CourseService, private router: Router) {}

  ngOnInit() {
    this.loadEnrolledCourses();
  }

  loadEnrolledCourses() {
    this.enrolledCourses = this.courseService.getEnrolledCourses();
  }

  viewCourse(courseId: number) {
    this.router.navigate(['/course-details', courseId]);
  }

  continueLearning(courseId: number) {
    this.router.navigate(['/course-details', courseId]);
  }

   loadCourses() {
    this.enrolledCourses = this.courseService.getEnrolledCourses();
  }
}
