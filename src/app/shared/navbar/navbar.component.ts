import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule,RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  isLoggedIn = false;
  userName: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
  this.loadUser();
  window.addEventListener('storage', () => this.loadUser()); // ✅ detects changes
}

loadUser() {
  const user = localStorage.getItem('user');
  if (user) {
    const parsedUser = JSON.parse(user);
    this.isLoggedIn = true;
    this.userName = parsedUser.name;
  } else {
    this.isLoggedIn = false;
    this.userName = '';
  }
}


  updateUserStatus() {
    const user = this.authService.getCurrentUser();
    this.isLoggedIn = !!user;
    this.userName = user ? user.name : '';
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.userName = '';
    this.router.navigate(['/login']);
  }
}
