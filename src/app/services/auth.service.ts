// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private currentUser: any = null;

//   constructor() {
//     const savedUser = localStorage.getItem('currentUser');
//     if (savedUser) {
//       this.currentUser = JSON.parse(savedUser);
//     }
//   }

//   signup(name: string, email: string, password: string): boolean {
//     const users = JSON.parse(localStorage.getItem('users') || '[]');
//     const existing = users.find((u: any) => u.email === email);
//     if (existing) {
//       alert('User already exists!');
//       return false;
//     }

//     users.push({ name, email, password });
//     localStorage.setItem('users', JSON.stringify(users));
//     alert('Signup successful! Please login.');
//     return true;
//   }

//   login(email: string, password: string): boolean {
//     const users = JSON.parse(localStorage.getItem('users') || '[]');
//     const user = users.find((u: any) => u.email === email && u.password === password);
//     if (user) {
//       this.currentUser = { name: user.name, email: user.email };
//       localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
//       alert(`Welcome back, ${user.name}!`);
//       return true;
//     } else {
//       alert('Invalid credentials');
//       return false;
//     }
//   }

//   logout() {
//     localStorage.removeItem('currentUser');
//     this.currentUser = null;
//   }

//  getCurrentUser() {
//     return this.currentUser;
//   }

//   isLoggedIn(): boolean {
//     return !!localStorage.getItem('currentUser');
//   }
// }
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: any = null;

  constructor() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }

  getCurrentUser() {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser = null;
  }
}