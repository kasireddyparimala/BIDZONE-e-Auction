import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateUserRequest, UserRole } from '../../model/user.model';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class SignupComponent {
  // Signup form data
  signupData: CreateUserRequest & { confirmPassword: string } = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: undefined
  };

  // UI state
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;
  showConfirmPassword = false;
  currentStep = 1;
  totalSteps = 2;

  // Form validation
  formErrors: any = {};

  constructor(private router: Router) {}

  onSubmit() {
    if (this.isValidSignup()) {
      this.isLoading = true;
      this.errorMessage = '';
      
      // Simulate API call - replace with actual registration service
      setTimeout(() => {
        if (this.registerUser()) {
          this.successMessage = 'Account created successfully! Welcome to our platform.';
          this.isLoading = false;
          
          // Redirect to user dashboard after 2 seconds
          setTimeout(() => {
            this.router.navigate(['/user/dashboard']);
          }, 2000);
        } else {
          this.errorMessage = 'Registration failed. Please try again.';
          this.isLoading = false;
        }
      }, 1500);
    }
  }

  // Mock registration - replace with actual service call
  private registerUser(): boolean {
    // Simulate successful registration
    console.log('User registration data:', this.signupData);
    return true;
  }

  private isValidSignup(): boolean {
    this.formErrors = {};
    let isValid = true;

    // Username validation
    if (!this.signupData.username.trim()) {
      this.formErrors.username = 'Username is required';
      isValid = false;
    } else if (this.signupData.username.length < 3) {
      this.formErrors.username = 'Username must be at least 3 characters';
      isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.signupData.email.trim()) {
      this.formErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(this.signupData.email)) {
      this.formErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Password validation
    if (!this.signupData.password) {
      this.formErrors.password = 'Password is required';
      isValid = false;
    } else if (this.signupData.password.length < 6) {
      this.formErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    // Confirm password validation
    if (this.signupData.password !== this.signupData.confirmPassword) {
      this.formErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    // First name validation
    if (!this.signupData.firstName.trim()) {
      this.formErrors.firstName = 'First name is required';
      isValid = false;
    }

    // Last name validation
    if (!this.signupData.lastName.trim()) {
      this.formErrors.lastName = 'Last name is required';
      isValid = false;
    }

    // Phone validation (optional but if provided should be valid)
    if (this.signupData.phone && this.signupData.phone.trim()) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(this.signupData.phone.replace(/\s/g, ''))) {
        this.formErrors.phone = 'Please enter a valid phone number';
        isValid = false;
      }
    }

    if (!isValid) {
      this.errorMessage = 'Please fix the errors below';
    }

    return isValid;
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      // Validate current step
      if (this.currentStep === 1) {
        const step1Valid = this.signupData.username.trim() && 
                          this.signupData.email.trim() && 
                          this.signupData.password.length >= 6 &&
                          this.signupData.password === this.signupData.confirmPassword;
        
        if (step1Valid) {
          this.currentStep++;
          this.errorMessage = '';
        } else {
          this.errorMessage = 'Please complete all fields correctly';
        }
      }
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.errorMessage = '';
    }
  }

  togglePasswordVisibility(field: 'password' | 'confirmPassword') {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  clearError() {
    this.errorMessage = '';
    this.formErrors = {};
  }

  clearSuccess() {
    this.successMessage = '';
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }


  resetForm() {
    this.signupData = {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      phone: '',
      dateOfBirth: undefined
    };
    this.currentStep = 1;
    this.formErrors = {};
    this.errorMessage = '';
    this.successMessage = '';
  }

  hasError(field: string): boolean {
    return !!this.formErrors[field];
  }

  getError(field: string): string {
    return this.formErrors[field] || '';
  }
}
