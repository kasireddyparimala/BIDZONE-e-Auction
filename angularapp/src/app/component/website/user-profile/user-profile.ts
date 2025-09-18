import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserProfile } from '../../model/user-profile.model';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.css']
})
export class UserProfileComponent {
  profile: UserProfile = {
    id: 1,
    userId: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: new Date('1990-05-15'),
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    profileImage: 'https://via.placeholder.com/150x150?text=JD',
    bio: 'Passionate collector of vintage items and antiques. Love participating in auctions and finding unique treasures.',
    avatar: 'https://via.placeholder.com/150x150?text=JD',
    location: 'New York, NY',
    website: 'https://johndoe.com',
    socialMedia: {
      twitter: '@johndoe',
      instagram: '@johndoe',
      facebook: 'johndoe'
    },
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      bidAlerts: true,
      auctionEndingAlerts: true,
      marketingEmails: false
    },
    visibility: 'PUBLIC' as any,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date()
  };

  isEditing = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  constructor(private router: Router) {}

  // Navigation methods
  navigateToDashboard() {
    this.router.navigate(['/user/dashboard']);
  }

  navigateToAuctions() {
    this.router.navigate(['/user/auctions']);
  }

  navigateToMyBids() {
    this.router.navigate(['/user/my-bids']);
  }

  navigateToWatchlist() {
    this.router.navigate(['/user/watchlist']);
  }

  navigateToOrders() {
    this.router.navigate(['/user/orders']);
  }

  navigateToNotifications() {
    this.router.navigate(['/user/notifications']);
  }

  navigateToSettings() {
    this.router.navigate(['/user/settings']);
  }

  logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    this.router.navigate(['/login']);
  }

  // Profile management
  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      // Reset any unsaved changes
      this.selectedFile = null;
      this.imagePreview = null;
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfile() {
    if (this.selectedFile) {
      // In a real app, you would upload the file here
      console.log('Uploading file:', this.selectedFile.name);
      this.profile.profileImage = this.imagePreview || this.profile.profileImage;
    }
    
    this.profile.updatedAt = new Date();
    this.isEditing = false;
    this.selectedFile = null;
    this.imagePreview = null;
    
    alert('Profile updated successfully!');
  }

  cancelEdit() {
    this.isEditing = false;
    this.selectedFile = null;
    this.imagePreview = null;
    // Reset form to original values
    this.loadProfile();
  }

  loadProfile() {
    // In a real app, this would load from an API
    this.profile = {
      id: 1,
      userId: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      dateOfBirth: new Date('1990-05-15'),
      address: {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      profileImage: 'https://via.placeholder.com/150x150?text=JD',
      bio: 'Passionate collector of vintage items and antiques. Love participating in auctions and finding unique treasures.',
      avatar: 'https://via.placeholder.com/150x150?text=JD',
      location: 'New York, NY',
      website: 'https://johndoe.com',
      socialMedia: {
        twitter: '@johndoe',
        instagram: '@johndoe',
        facebook: 'johndoe'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: false,
        bidAlerts: true,
        auctionEndingAlerts: true,
        marketingEmails: false
      },
      visibility: 'PUBLIC' as any,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date()
    };
  }

  // Utility methods
  getFullName(): string {
    return `${this.profile.firstName} ${this.profile.lastName}`;
  }

  getAge(): number {
    const today = new Date();
    const birthDate = new Date(this.profile.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  getMemberSince(): string {
    return this.profile.createdAt.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  }

  getLastUpdated(): string {
    return this.profile.updatedAt.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }

  // Statistics (mock data)
  getTotalBids(): number {
    return 25;
  }

  getWonAuctions(): number {
    return 8;
  }

  getTotalSpent(): number {
    return 12500;
  }

  getWatchlistItems(): number {
    return 12;
  }

  updateDateOfBirth(dateString: string) {
    this.profile.dateOfBirth = new Date(dateString);
  }
}
