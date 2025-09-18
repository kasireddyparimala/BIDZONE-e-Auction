import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { User, LoginRequest, LoginResponse, CreateUserRequest } from '../model/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth'; // Your backend URL
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) {
    // Check if user is already logged in on service initialization
    this.loadCurrentUser();
  }

  // Login user
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, credentials, this.httpOptions)
      .pipe(
        tap(response => {
          // Store token and user info
          this.storeAuthData(response);
        }),
        catchError(this.handleError)
      );
  }

  // Register new user
  register(userData: CreateUserRequest): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, userData, this.httpOptions)
      .pipe(
        map(user => ({
          ...user,
          dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth) : undefined,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined,
          updatedAt: user.updatedAt ? new Date(user.updatedAt) : undefined,
          lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : undefined
        })),
        catchError(this.handleError)
      );
  }

  // Logout user
  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {}, this.getAuthHeaders())
      .pipe(
        tap(() => {
          this.clearAuthData();
        }),
        catchError(() => {
          // Even if logout fails on server, clear local data
          this.clearAuthData();
          return throwError(() => new Error('Logout failed'));
        })
      );
  }

  // Refresh token
  refreshToken(): Observable<LoginResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    return this.http.post<LoginResponse>(`${this.baseUrl}/refresh`, 
      { refreshToken }, this.httpOptions)
      .pipe(
        tap(response => {
          this.storeAuthData(response);
        }),
        catchError(this.handleError)
      );
  }

  // Get current user info
  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/me`, this.getAuthHeaders())
      .pipe(
        map(user => ({
          ...user,
          dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth) : undefined,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined,
          updatedAt: user.updatedAt ? new Date(user.updatedAt) : undefined,
          lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : undefined
        })),
        tap(user => {
          this.currentUserSubject.next(user);
        }),
        catchError(this.handleError)
      );
  }

  // Update user profile
  updateProfile(userData: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/profile`, userData, this.getAuthHeaders())
      .pipe(
        map(user => ({
          ...user,
          dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth) : undefined,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined,
          updatedAt: user.updatedAt ? new Date(user.updatedAt) : undefined,
          lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : undefined
        })),
        tap(user => {
          this.currentUserSubject.next(user);
        }),
        catchError(this.handleError)
      );
  }

  // Change password
  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/change-password`, 
      { oldPassword, newPassword }, this.getAuthHeaders())
      .pipe(
        catchError(this.handleError)
      );
  }

  // Forgot password
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot-password`, 
      { email }, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Reset password
  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/reset-password`, 
      { token, newPassword }, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    // Check if token is expired
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp > currentTime;
    } catch {
      return false;
    }
  }

  // Check if user has specific role
  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  // Get stored token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Get refresh token
  private getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  }

  // Get current user value (synchronous)
  getCurrentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Store authentication data
  private storeAuthData(response: LoginResponse): void {
    localStorage.setItem('auth_token', response.token);
    if ('refreshToken' in response) {
      localStorage.setItem('refresh_token', (response as any).refreshToken);
    }
    localStorage.setItem('user_data', JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  // Clear authentication data
  private clearAuthData(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_data');
    this.currentUserSubject.next(null);
  }

  // Load user from localStorage on service init
  private loadCurrentUser(): void {
    const token = this.getToken();
    const userData = localStorage.getItem('user_data');
    
    if (token && userData && this.isAuthenticated()) {
      try {
        const user = JSON.parse(userData);
        this.currentUserSubject.next(user);
      } catch {
        this.clearAuthData();
      }
    } else {
      this.clearAuthData();
    }
  }

  // Get authorization headers
  private getAuthHeaders() {
    const token = this.getToken();
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      })
    };
  }

  // Error handler
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Bad Request';
          break;
        case 401:
          errorMessage = 'Invalid credentials or session expired';
          break;
        case 403:
          errorMessage = 'Access denied';
          break;
        case 404:
          errorMessage = 'Service not found';
          break;
        case 409:
          errorMessage = 'User already exists';
          break;
        case 422:
          errorMessage = 'Invalid input data';
          break;
        case 500:
          errorMessage = 'Internal server error';
          break;
        default:
          errorMessage = error.error?.message || `Error Code: ${error.status}`;
      }
    }
    
    console.error('AuthService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
