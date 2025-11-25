import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    RouterLink
  ],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {

  constructor(private router: Router) {}

  searchKeyword: string = '';
  selectedCategory: string = 'All';

  categories = ['All', 'Web Development', 'Data Science', 'UI/UX Design', 'Machine Learning'];

  courses = [
    { id: 1, title: 'Python for Beginners', category: 'Data Science', instructor: 'Alex Brown', rating: 4.8, image: 'https://prod-discovery.edx-cdn.org/cdn-cgi/image/width=auto,height=auto,quality=75,format=webp/media/course/image/381a0046-5d78-4790-8776-74620d59f48e-e2e7f4677ce2.jpeg' },
    { id: 2, title: 'Angular Mastery', category: 'Web Development', instructor: 'Sarah White', rating: 4.9, image: 'https://miro.medium.com/v2/resize:fit:1400/1*D7g8Lz01quKJCXNwnjOlPA.png' },
    { id: 3, title: 'UI/UX Design Essentials', category: 'UI/UX Design', instructor: 'Emily Johnson', rating: 4.7, image: 'https://www.simplilearn.com/ice9/free_resources_article_thumb/What_is_Data_Analysis.jpg' },
    { id: 4, title: 'Machine Learning Pro', category: 'Machine Learning', instructor: 'Chris Lee', rating: 4.6, image: 'https://cdn.pixabay.com/photo/2020/04/23/12/36/ai-5080704_1280.jpg' },
    { id: 5, title: 'React Bootcamp', category: 'Web Development', instructor: 'Alex Kim', rating: 4.8, image: 'https://cdn.pixabay.com/photo/2016/11/29/09/32/computer-1869306_1280.jpg' }
  ];

  get filteredCourses() {
    return this.courses.filter(course => {
      const matchesCategory = this.selectedCategory === 'All' || course.category === this.selectedCategory;
      const matchesSearch = course.title.toLowerCase().includes(this.searchKeyword.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  viewCourse(courseId: number) {
    this.router.navigate(['/course', courseId]);
  }
}
