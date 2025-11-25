import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { AboutComponent } from './pages/about/about.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CourseDetailsComponent } from './pages/course-details/course-details.component';
import { MyCoursesComponent } from './my-courses/my-courses.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CareerPathsComponent } from './pages/career-paths/career-paths.component';
import { ApiDemoComponent } from './pages/api-demo/api-demo.component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'courses/:id', component: CourseDetailsComponent },
  {path:'my-courses', component:MyCoursesComponent},
  {path: 'profile',component: ProfileComponent},
  // {path:'career-:id', component: CoursesComponent},
  {path:'career-paths', component: CareerPathsComponent},
  { path: 'api-demo', component: ApiDemoComponent },


];
