import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-settings.html',
  styleUrls: ['./user-settings.css']
})
export class UserSettingsComponent {
  settings = {
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      bidAlerts: true,
      auctionEndAlerts: true,
      marketingEmails: false,
      pushNotifications: true
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: false,
      allowMessages: true
    },
    security: {
      twoFactorAuth: false,
      loginAlerts: true,
      sessionTimeout: 30
    },
    preferences: {
      currency: 'USD',
      timezone: 'America/New_York',
      language: 'en',
      theme: 'light'
    }
  };

  passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  isChangingPassword = false;
  isSaving = false;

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

  navigateToProfile() {
    this.router.navigate(['/user/profile']);
  }

  navigateToOrders() {
    this.router.navigate(['/user/orders']);
  }

  navigateToNotifications() {
    this.router.navigate(['/user/notifications']);
  }

  logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    this.router.navigate(['/login']);
  }

  // Settings management
  saveSettings() {
    this.isSaving = true;
    
    // Simulate API call
    setTimeout(() => {
      console.log('Settings saved:', this.settings);
      this.isSaving = false;
      alert('Settings saved successfully!');
    }, 1000);
  }

  resetSettings() {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      this.settings = {
        notifications: {
          emailNotifications: true,
          smsNotifications: false,
          bidAlerts: true,
          auctionEndAlerts: true,
          marketingEmails: false,
          pushNotifications: true
        },
        privacy: {
          profileVisibility: 'public',
          showEmail: false,
          showPhone: false,
          allowMessages: true
        },
        security: {
          twoFactorAuth: false,
          loginAlerts: true,
          sessionTimeout: 30
        },
        preferences: {
          currency: 'USD',
          timezone: 'America/New_York',
          language: 'en',
          theme: 'light'
        }
      };
      alert('Settings reset to default values');
    }
  }

  // Password management
  togglePasswordChange() {
    this.isChangingPassword = !this.isChangingPassword;
    if (!this.isChangingPassword) {
      this.passwordForm = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      };
    }
  }

  changePassword() {
    if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    if (this.passwordForm.newPassword.length < 8) {
      alert('New password must be at least 8 characters long');
      return;
    }

    // Simulate API call
    console.log('Changing password...');
    alert('Password changed successfully!');
    
    this.passwordForm = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
    this.isChangingPassword = false;
  }

  // Export/Import settings
  exportSettings() {
    const settingsJson = JSON.stringify(this.settings, null, 2);
    const blob = new Blob([settingsJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'auction-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  importSettings(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        try {
          const importedSettings = JSON.parse(e.target.result);
          this.settings = { ...this.settings, ...importedSettings };
          alert('Settings imported successfully!');
        } catch (error) {
          alert('Error importing settings. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  }

  // Account management
  deleteAccount() {
    const confirmation = prompt('Type "DELETE" to confirm account deletion:');
    if (confirmation === 'DELETE') {
      if (confirm('This action cannot be undone. Are you absolutely sure?')) {
        console.log('Account deletion requested');
        alert('Account deletion request submitted. You will receive an email confirmation.');
      }
    }
  }

  // Utility methods
  getProfileVisibilityText(visibility: string): string {
    switch (visibility) {
      case 'public': return 'Public';
      case 'private': return 'Private';
      case 'friends': return 'Friends Only';
      default: return visibility;
    }
  }

  getCurrencyText(currency: string): string {
    switch (currency) {
      case 'USD': return 'US Dollar ($)';
      case 'EUR': return 'Euro (€)';
      case 'GBP': return 'British Pound (£)';
      case 'JPY': return 'Japanese Yen (¥)';
      default: return currency;
    }
  }

  getLanguageText(language: string): string {
    switch (language) {
      case 'en': return 'English';
      case 'es': return 'Spanish';
      case 'fr': return 'French';
      case 'de': return 'German';
      default: return language;
    }
  }

  getThemeText(theme: string): string {
    switch (theme) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';
      case 'auto': return 'Auto';
      default: return theme;
    }
  }
}
