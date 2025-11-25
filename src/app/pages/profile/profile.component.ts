import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatProgressBarModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = null;
  enrolledCourses: any[] = [];
  totalCourses = 0;
  overallProgress = 0;
  memberSince = '';

  constructor(private router: Router, private courseService: CourseService) {}

  ngOnInit() {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.memberSince = 'Oct 2025'; // static for demo
      this.loadDashboardData();
    } else {
      alert('Please log in first.');
      this.router.navigate(['/login']);
    }
  }

  loadDashboardData() {
    this.enrolledCourses = this.courseService.getEnrolledCourses();
    this.totalCourses = this.enrolledCourses.length;

    // Calculate overall progress average
    if (this.totalCourses > 0) {
      const totalProgress = this.enrolledCourses.reduce((sum, c) => sum + (c.progress || 0), 0);
      this.overallProgress = Math.round(totalProgress / this.totalCourses);
    }
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
