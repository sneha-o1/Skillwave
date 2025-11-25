import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressBarModule
  ],
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit {

  courseId!: number;
  course: any;
  lessonsCompleted = 0;
  totalLessons = 5; // demo purpose

  constructor(
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private courseService: CourseService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.courseId = +params['id'];
      // ✅ Fetch course from service instead of local array
      this.course = this.courseService.getAllCourses()
        .find(c => c.id === this.courseId);

      if (!this.course) {
        this.snackBar.open('⚠️ Course not found!', 'Close', { duration: 3000 });
      }
    });
  }

  enrollCourse() {
    this.courseService.enrollCourse(this.course);
    this.snackBar.open(`✅ Enrolled in ${this.course.title}`, 'Close', { duration: 2500 });
  }

  completeLesson() {
    if (this.lessonsCompleted < this.totalLessons) {
      this.lessonsCompleted++;
      const progress = Math.round((this.lessonsCompleted / this.totalLessons) * 100);
      this.courseService.updateProgress(this.courseId, progress);
      this.snackBar.open(`Progress updated: ${progress}%`, 'Close', { duration: 1500 });
    } else {
      this.snackBar.open('🎉 All lessons completed!', 'Close', { duration: 2000 });
    }
  }

  startLearning() {
    console.log('Starting course:', this.course.title);
    this.snackBar.open(`📘 Starting ${this.course.title}...`, 'Close', { duration: 2000 });
  }
}
