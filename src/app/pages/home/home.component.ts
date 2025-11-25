import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, FormsModule, RouterLink, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  searchKeyword: string = '';

  constructor(private router: Router) {}

  featuredCourses = [
    { id: 1, title: 'Python for Beginners', instructor: 'Alex Brown', rating: 4.8, students: 3200, category: 'Data Science', image: 'https://media.licdn.com/dms/image/v2/D5612AQF7GSp3l4pztQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1686548640655?e=2147483647&v=beta&t=2Vu9gaBSiCCEx_-dbQptHTBZI4atZZAhSrtrxcYkT-c' },
    { id: 2, title: 'Angular Mastery', instructor: 'Sarah White', rating: 4.9, students: 2700, category: 'Web Development', image: 'https://miro.medium.com/v2/resize:fit:1400/1*D7g8Lz01quKJCXNwnjOlPA.png' },
    { id: 3, title: 'Data Analysis with Pandas', instructor: 'Chris Lee', rating: 4.7, students: 1800, category: 'Data Science', image: 'https://cdn.pixabay.com/photo/2024/12/15/04/21/ai-generated-9268114_1280.jpg' },
    { id: 4, title: 'UI/UX Design Essentials', instructor: 'Emily Johnson', rating: 4.9, students: 2100, category: 'UI/UX Design', image: 'https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg' }
  ];

  categories = [
    { name: 'Web Development', image: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png' },
    { name: 'Data Science', image: 'https://cdn-icons-png.flaticon.com/512/4149/4149656.png' },
    { name: 'UI/UX Design', image: 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png' },
    { name: 'Machine Learning', image: 'https://cdn-icons-png.flaticon.com/512/10706/10706067.png' },
  ];

  trendingCourses = [
    { id: 2, title: 'Angular Mastery', instructor: 'John Doe', image: 'https://miro.medium.com/1*Kj8Eq401fP2ecTY8r9B89Q.png' },
    { id: 1, title: 'Python for Data Science', instructor: 'Sara Khan', image: 'https://quantumzeitgeist.com/wp-content/uploads/python.jpg' },
    { id: 3, title: 'React Bootcamp', instructor: 'Alex Kim', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT89uJERRsPPYb8OZtPBvaLT9VGQq5u0rncg7i4ZC-Na26OodgLKUhfON3bjK5M4gFlIG4&usqp=CAU' },
  ];

  careers = [
    { title: 'Full Stack Developer', desc: 'Become job-ready with the complete MERN stack career path.', keyword: 'Web Development' },
    { title: 'AI Engineer', desc: 'Master AI technologies and machine learning models for real-world use.', keyword: 'Machine Learning' },
    { title: 'UI Designer', desc: 'Design intuitive user experiences with modern tools and workflows.', keyword: 'UI/UX Design' },
  ];

  testimonials = [
    { name: 'Riya Sharma', feedback: 'The best platform to upskill yourself. Loved the instructors!' },
    { name: 'Aditya Verma', feedback: 'Courses are industry-relevant and easy to follow. Highly recommend!' },
    { name: 'Sneha Kapoor', feedback: 'I landed a great job after completing the Full Stack path!' },
  ];

  // ---- Functional Behaviors ----

  searchCourses() {
    if (this.searchKeyword.trim() !== '') {
      this.router.navigate(['/courses'], { queryParams: { search: this.searchKeyword } });
    }
  }

  viewCourse(courseId: number) {
    this.router.navigate(['/courses', courseId]);
  }

  filterByCategory(category: string) {
    this.router.navigate(['/courses'], { queryParams: { category } });
  }

  exploreCareer(keyword: string) {
    this.router.navigate(['/career-paths'], { queryParams: { career: keyword } });
  }

  // ---- Scroll animations ----
  ngAfterViewInit() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });

    elements.forEach((el) => observer.observe(el));
  }

  // ---- Back to Top ----
  isVisible = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isVisible = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
