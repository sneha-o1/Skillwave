import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-api-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatCardModule],
  templateUrl: './api-demo.component.html',
  styleUrls: ['./api-demo.component.css']
})
export class ApiDemoComponent implements OnInit {
  posts: any[] = [];
  title = '';
  body = '';
  editingPostId: number | null = null;
  editTitle = '';
  editBody = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getPosts();
  }

  getPosts() {
    this.http.get('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .subscribe((data: any) => this.posts = data);
  }

  addPost() {
    const newPost = { title: this.title, body: this.body };
    this.http.post('https://jsonplaceholder.typicode.com/posts', newPost)
      .subscribe((post: any) => {
        this.posts.unshift(post);
        this.title = '';
        this.body = '';
      });
  }

  startEdit(post: any) {
    this.editingPostId = post.id;
    this.editTitle = post.title;
    this.editBody = post.body;
  }

 saveEdit(id: number) {
  const updated = { 
    id: id,
    title: this.editTitle, 
    body: this.editBody,
    userId: this.posts.find(p => p.id === id)?.userId
  };

  // If it's a locally added post (id > 100), just update it locally
  if (id > 100) {
    const index = this.posts.findIndex(p => p.id === id);
    if (index !== -1) {
      this.posts[index] = { ...this.posts[index], ...updated };
    }
    this.editingPostId = null;
    return;
  }

  // For real (fake server) posts, do the normal PUT
  this.http.put(`https://jsonplaceholder.typicode.com/posts/${id}`, updated)
    .subscribe({
      next: () => {
        const index = this.posts.findIndex(p => p.id === id);
        if (index !== -1) {
          this.posts[index] = { ...this.posts[index], ...updated };
        }
        this.editingPostId = null;
      },
      error: (error) => {
        console.error('Error updating post:', error);
        alert('Failed to update post (server simulation)');
      }
    });
}


  cancelEdit() {
    this.editingPostId = null;
  }

  deletePost(id: number) {
    this.http.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .subscribe(() => {
        this.posts = this.posts.filter(p => p.id !== id);
      });
  }
}
