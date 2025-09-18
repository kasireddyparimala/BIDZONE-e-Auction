import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginRequest, User } from '../../model/user.model';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // Login form data
  loginData: LoginRequest = {
    username: '',
    password: ''
  };

  // UI state
  isLoading = false;
  errorMessage = '';
  showPassword = false;
  rememberMe = false;

  constructor(private router: Router) {}

  onSubmit() {
    if (this.isValidLogin()) {
      this.isLoading = true;
      this.errorMessage = '';
      
      // Simulate API call - replace with actual authentication service
      setTimeout(() => {
        if (this.authenticateUser()) {
          // Success - redirect based on user type
          console.log('Login successful');
          // Redirect based on user type
          if (this.loginData.username === 'admin') {
            this.router.navigate(['/admin/auction']);
          } else {
            this.router.navigate(['/user/dashboard']);
          }
          this.isLoading = false;
        } else {
          // Failed authentication
          this.errorMessage = 'Invalid username or password';
          this.isLoading = false;
        }
      }, 1500); // Simulate network delay
    }
  }

  // Mock authentication - replace with actual service call
  private authenticateUser(): boolean {
    // Mock credentials for demo
    const validCredentials = [
      { username: 'admin', password: 'admin123' },
      { username: 'user', password: 'user123' },
      { username: 'test', password: 'test123' }
    ];

    return validCredentials.some(cred => 
      cred.username === this.loginData.username && 
      cred.password === this.loginData.password
    );
  }

  private isValidLogin(): boolean {
    if (!this.loginData.username.trim()) {
      this.errorMessage = 'Username is required';
      return false;
    }
    
    if (!this.loginData.password.trim()) {
      this.errorMessage = 'Password is required';
      return false;
    }
    
    if (this.loginData.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return false;
    }
    
    return true;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  clearError() {
    this.errorMessage = '';
  }

  navigateToSignup() {
    // Navigate to signup page
    this.router.navigate(['/signup']);
  }

  forgotPassword() {
    alert('Forgot password functionality would be implemented here');
  }

  // Demo login with preset credentials
  quickLogin(type: 'admin' | 'user') {
    if (type === 'admin') {
      this.loginData.username = 'admin';
      this.loginData.password = 'admin123';
    } else {
      this.loginData.username = 'user';
      this.loginData.password = 'user123';
    }
  }
}
