import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private allCourses = [
    {
      id: 1,
      title: 'Python for Beginners',
      instructor: 'Alex Brown',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNZuxzZBS2aMm1gHcgVnfe-aGqUcKj09N7g&s',
      description: 'Learn Python programming from scratch.'
    },
    {
      id: 2,
      title: 'Angular Mastery',
      instructor: 'Sarah White',
      image: 'https://cdn.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg',
      description: 'Master Angular with hands-on projects.'
    }
  ];

  constructor(private authService: AuthService) {}

  getAllCourses() {
    return this.allCourses;
  }

  enrollCourse(course: any) {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      alert('⚠️ Please login first to enroll in a course.');
      return;
    }

    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
    
    const already = enrollments.find(
      (e: any) => e.userEmail === currentUser.email && e.course.id === course.id
    );

    if (already) {
      alert('✅ You are already enrolled in this course.');
      return;
    }

    enrollments.push({ 
      userEmail: currentUser.email, 
      course: { ...course, progress: 0 }
    });
    
    localStorage.setItem('enrollments', JSON.stringify(enrollments));
    alert(`🎉 Enrolled successfully in ${course.title}`);
  }

  getEnrolledCourses() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return [];

    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
    return enrollments
      .filter((e: any) => e.userEmail === currentUser.email)
      .map((e: any) => e.course);
  }

  updateProgress(courseId: number, progress: number) {
  const currentUser = this.authService.getCurrentUser();
  if (!currentUser) return;

  let enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');

  // Find the user’s enrollment
  enrollments = enrollments.map((e: any) => {
    if (e.userEmail === currentUser.email && e.course.id === courseId) {
      e.course.progress = progress;
    }
    return e;
  });

  localStorage.setItem('enrollments', JSON.stringify(enrollments));
}

}
