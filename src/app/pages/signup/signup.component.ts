import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  name = '';
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router, private snackBar: MatSnackBar) {}

  signupUser() {
  const signupData = { name: this.name, email: this.email, password: this.password };
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const existingUser = users.find((u: any) => u.email === signupData.email);

  if (existingUser) {
    alert('User already exists. Please log in.');
    this.router.navigate(['/login']);
  } else {
    users.push(signupData);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('user', JSON.stringify(signupData)); // ✅ set active user
    alert('Signup successful!');
    this.router.navigate(['/profile']);
  }
}

}
