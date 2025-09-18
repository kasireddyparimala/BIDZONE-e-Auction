import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserProfile, UpdateProfileRequest, NotificationPreferences, PrivacySettings, ProfileVisibility } from '../../model/user-profile.model';

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfileComponent implements OnInit {
  // User profiles list
  profiles: UserProfile[] = [];
  
  // Selected profile for editing
  selectedProfile: UserProfile | null = null;
  
  // New profile form data
  newProfile: UserProfile = {
    id: 0,
    userId: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: new Date(),
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    profileImage: '',
    bio: '',
    avatar: '',
    website: '',
    location: '',
    socialMedia: {
      twitter: '',
      instagram: '',
      facebook: ''
    },
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      marketingEmails: false,
      bidAlerts: true,
      auctionEndingAlerts: true
    },
    visibility: ProfileVisibility.PUBLIC,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  // Photo upload
  selectedPhoto: File | null = null;
  photoPreview: string | null = null;
  
  // Profile visibility options
  profileVisibilityOptions = Object.values(ProfileVisibility);
  
  // UI state
  showCreateForm = false;
  isLoading = false;
  uploadingPhoto = false;

  ngOnInit() {
    this.loadProfiles();
  }

  loadProfiles() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.profiles = [
      {
        id: 1,
        userId: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        dateOfBirth: new Date('1990-05-15'),
        address: {
          street: '123 Main Street',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
          country: 'USA'
        },
        profileImage: 'assets/avatars/user1.jpg',
        bio: 'Passionate collector of vintage electronics and tech gadgets.',
        avatar: 'assets/avatars/user1.jpg',
        website: 'https://johndoe.tech',
        location: 'San Francisco, CA',
        socialMedia: {
          twitter: '@johndoe',
          instagram: '@johndoe_tech',
          facebook: 'John Doe'
        },
        preferences: {
          emailNotifications: true,
          smsNotifications: false,
          marketingEmails: false,
          bidAlerts: true,
          auctionEndingAlerts: true
        },
        visibility: ProfileVisibility.PUBLIC,
        createdAt: new Date('2023-06-15'),
        updatedAt: new Date('2024-01-10')
      },
      {
        id: 2,
        userId: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phone: '+1 (555) 987-6543',
        dateOfBirth: new Date('1985-12-10'),
        address: {
          street: '456 Broadway',
          city: 'New York',
          state: 'NY',
          zipCode: '10013',
          country: 'USA'
        },
        profileImage: 'assets/avatars/user2.jpg',
        bio: 'Art enthusiast and occasional seller of unique collectibles.',
        avatar: 'assets/avatars/user2.jpg',
        website: '',
        location: 'New York, NY',
        socialMedia: {
          twitter: '@janesmith',
          instagram: '@jane_art',
          facebook: 'Jane Smith'
        },
        preferences: {
          emailNotifications: true,
          smsNotifications: true,
          marketingEmails: true,
          bidAlerts: true,
          auctionEndingAlerts: true
        },
        visibility: ProfileVisibility.FRIENDS_ONLY,
        createdAt: new Date('2023-08-20'),
        updatedAt: new Date('2024-01-08')
      }
    ];
    this.isLoading = false;
  }

  createProfile() {
    if (this.isValidProfile(this.newProfile)) {
      const profile: UserProfile = {
        ...this.newProfile,
        id: this.profiles.length + 1,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.profiles.push(profile);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editProfile(profile: UserProfile) {
    this.selectedProfile = { ...profile };
    this.photoPreview = profile.avatar || null;
  }

  updateProfile() {
    if (this.selectedProfile) {
      const index = this.profiles.findIndex(p => p.id === this.selectedProfile!.id);
      if (index !== -1) {
        this.profiles[index] = { 
          ...this.selectedProfile,
          updatedAt: new Date()
        };
        this.selectedProfile = null;
        this.photoPreview = null;
        this.selectedPhoto = null;
      }
    }
  }

  deleteProfile(profileId: number) {
    if (confirm('Are you sure you want to delete this profile?')) {
      this.profiles = this.profiles.filter(p => p.id !== profileId);
    }
  }

  cancelEdit() {
    this.selectedProfile = null;
    this.photoPreview = null;
    this.selectedPhoto = null;
  }

  resetForm() {
    this.newProfile = {
      id: 0,
      userId: 0,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: new Date(),
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      },
      profileImage: '',
      bio: '',
      avatar: '',
      website: '',
      location: '',
      socialMedia: {
        twitter: '',
        instagram: '',
        facebook: ''
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: false,
        marketingEmails: false,
        bidAlerts: true,
        auctionEndingAlerts: true
      },
      visibility: ProfileVisibility.PUBLIC,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.photoPreview = null;
    this.selectedPhoto = null;
  }

  // Photo upload functionality
  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedPhoto = file;
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  uploadPhoto() {
    if (this.selectedPhoto) {
      this.uploadingPhoto = true;
      
      // Simulate upload - replace with actual upload service
      setTimeout(() => {
        // Mock uploaded URL
        const uploadedUrl = `assets/avatars/uploaded_${Date.now()}.jpg`;
        
        if (this.selectedProfile) {
          this.selectedProfile.avatar = uploadedUrl;
        } else {
          this.newProfile.avatar = uploadedUrl;
        }
        
        this.uploadingPhoto = false;
        console.log('Photo uploaded:', uploadedUrl);
      }, 2000);
    }
  }

  removePhoto() {
    if (this.selectedProfile) {
      this.selectedProfile.avatar = '';
    } else {
      this.newProfile.avatar = '';
    }
    this.photoPreview = null;
    this.selectedPhoto = null;
  }

  private isValidProfile(profile: UserProfile): boolean {
    return profile.userId > 0;
  }

  getVisibilityText(visibility: ProfileVisibility): string {
    return visibility.replace(/_/g, ' ').toLowerCase();
  }

  getVisibilityColor(visibility: ProfileVisibility): string {
    switch (visibility) {
      case ProfileVisibility.PUBLIC: return 'visibility-public';
      case ProfileVisibility.FRIENDS_ONLY: return 'visibility-friends';
      case ProfileVisibility.PRIVATE: return 'visibility-private';
      default: return 'visibility-public';
    }
  }

  getCategoryName(categoryId: number): string {
    const categories: {[key: number]: string} = {
      1: 'Electronics',
      2: 'Computers',
      3: 'Phones',
      4: 'Books'
    };
    return categories[categoryId] || `Category #${categoryId}`;
  }

  getUserName(userId: number): string {
    const users: {[key: number]: string} = {
      1: 'John Doe',
      2: 'Jane Smith',
      3: 'Mike Johnson',
      4: 'Sarah Wilson'
    };
    return users[userId] || `User #${userId}`;
  }

  getPublicProfilesCount(): number {
    return this.profiles.filter(p => p.visibility === ProfileVisibility.PUBLIC).length;
  }

  getPrivateProfilesCount(): number {
    return this.profiles.filter(p => p.visibility === ProfileVisibility.PRIVATE).length;
  }
}
