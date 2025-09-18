import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, UserRole, CreateUserRequest } from '../../model/user.model';

@Component({
  selector: 'app-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent implements OnInit {
  // Users list
  users: User[] = [];
  
  // Selected user for editing
  selectedUser: User | null = null;
  
  // New user form data
  newUser: CreateUserRequest = {
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: undefined,
    role: UserRole.USER
  };
  
  // User roles enum for dropdown
  userRoles = Object.values(UserRole);
  
  // UI state
  showCreateForm = false;
  isLoading = false;
  showPassword = false;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.users = [
      {
        userId: 1,
        username: 'john_doe',
        email: 'john@example.com',
        firstName: 'John',
        lastName: 'Doe',
        phone: '+1234567890',
        role: UserRole.USER,
        isActive: true,
        isVerified: true,
        createdAt: new Date('2024-01-01'),
        lastLoginAt: new Date('2024-01-10')
      },
      {
        userId: 2,
        username: 'admin_user',
        email: 'admin@example.com',
        firstName: 'Admin',
        lastName: 'User',
        phone: '+1234567891',
        role: UserRole.ADMIN,
        isActive: true,
        isVerified: true,
        createdAt: new Date('2024-01-01'),
        lastLoginAt: new Date('2024-01-12')
      }
    ];
    this.isLoading = false;
  }

  createUser() {
    if (this.isValidUser(this.newUser)) {
      const user: User = {
        ...this.newUser,
        userId: this.users.length + 1,
        role: UserRole.USER,
        isActive: true,
        isVerified: false,
        createdAt: new Date()
      };
      
      this.users.push(user);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editUser(user: User) {
    this.selectedUser = { ...user };
  }

  updateUser() {
    if (this.selectedUser) {
      const index = this.users.findIndex(u => u.userId === this.selectedUser!.userId);
      if (index !== -1) {
        this.users[index] = { ...this.selectedUser };
        this.selectedUser = null;
      }
    }
  }

  deleteUser(userId: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(u => u.userId !== userId);
    }
  }

  toggleUserStatus(user: User) {
    user.isActive = !user.isActive;
  }

  verifyUser(user: User) {
    user.isVerified = true;
  }

  cancelEdit() {
    this.selectedUser = null;
  }

  resetForm() {
    this.newUser = {
      username: '',
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phone: '',
      dateOfBirth: undefined,
      role: UserRole.USER
    };
  }

  private isValidUser(user: CreateUserRequest): boolean {
    return user.username.trim() !== '' && 
           user.email.trim() !== '' && 
           user.password.length >= 6 &&
           user.firstName.trim() !== '' &&
           user.lastName.trim() !== '';
  }

  getRoleColor(role: UserRole): string {
    switch (role) {
      case UserRole.ADMIN: return 'role-admin';
      case UserRole.MODERATOR: return 'role-moderator';
      case UserRole.USER: return 'role-user';
      default: return 'role-user';
    }
  }

  getStatusColor(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  getActiveUsersCount(): number {
    return this.users.filter(u => u.isActive).length;
  }

  getInactiveUsersCount(): number {
    return this.users.filter(u => !u.isActive).length;
  }

  getVerifiedUsersCount(): number {
    return this.users.filter(u => u.isVerified).length;
  }

  updateSelectedUserDateOfBirth(event: any) {
    if (this.selectedUser) {
      this.selectedUser.dateOfBirth = event ? new Date(event) : undefined;
    }
  }
}
