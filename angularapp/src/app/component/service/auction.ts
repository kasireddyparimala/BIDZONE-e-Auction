import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Auction, CreateAuctionRequest, UpdateAuctionRequest } from '../model/auction.model';

@Injectable({
  providedIn: 'root'
})
export class AuctionService {
  private baseUrl = 'http://localhost:8080/api/auctions'; // Your backend URL
  
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // Get all auctions
  getAllAuctions(): Observable<Auction[]> {
    return this.http.get<Auction[]>(this.baseUrl)
      .pipe(
        map(auctions => auctions.map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        }))),
        catchError(this.handleError)
      );
  }

  // Get auction by ID
  getAuctionById(id: number): Observable<Auction> {
    return this.http.get<Auction>(`${this.baseUrl}/${id}`)
      .pipe(
        map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        })),
        catchError(this.handleError)
      );
  }

  // Create new auction
  createAuction(auction: CreateAuctionRequest): Observable<Auction> {
    return this.http.post<Auction>(this.baseUrl, auction, this.httpOptions)
      .pipe(
        map(createdAuction => ({
          ...createdAuction,
          endTime: new Date(createdAuction.endTime),
          createdAt: createdAuction.createdAt ? new Date(createdAuction.createdAt) : new Date(),
          updatedAt: createdAuction.updatedAt ? new Date(createdAuction.updatedAt) : new Date()
        })),
        catchError(this.handleError)
      );
  }

  // Update auction
  updateAuction(id: number, auction: UpdateAuctionRequest): Observable<Auction> {
    return this.http.put<Auction>(`${this.baseUrl}/${id}`, auction, this.httpOptions)
      .pipe(
        map(updatedAuction => ({
          ...updatedAuction,
          endTime: new Date(updatedAuction.endTime),
          createdAt: updatedAuction.createdAt ? new Date(updatedAuction.createdAt) : new Date(),
          updatedAt: updatedAuction.updatedAt ? new Date(updatedAuction.updatedAt) : new Date()
        })),
        catchError(this.handleError)
      );
  }

  // Delete auction
  deleteAuction(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Get auctions by category
  getAuctionsByCategory(categoryId: number): Observable<Auction[]> {
    return this.http.get<Auction[]>(`${this.baseUrl}/category/${categoryId}`)
      .pipe(
        map(auctions => auctions.map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        }))),
        catchError(this.handleError)
      );
  }

  // Get auctions by seller
  getAuctionsBySeller(sellerId: number): Observable<Auction[]> {
    return this.http.get<Auction[]>(`${this.baseUrl}/seller/${sellerId}`)
      .pipe(
        map(auctions => auctions.map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        }))),
        catchError(this.handleError)
      );
  }

  // Search auctions
  searchAuctions(query: string): Observable<Auction[]> {
    return this.http.get<Auction[]>(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`)
      .pipe(
        map(auctions => auctions.map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        }))),
        catchError(this.handleError)
      );
  }

  // End auction
  endAuction(id: number): Observable<Auction> {
    return this.http.post<Auction>(`${this.baseUrl}/${id}/end`, {}, this.httpOptions)
      .pipe(
        map(auction => ({
          ...auction,
          endTime: new Date(auction.endTime),
          createdAt: auction.createdAt ? new Date(auction.createdAt) : new Date(),
          updatedAt: auction.updatedAt ? new Date(auction.updatedAt) : new Date()
        })),
        catchError(this.handleError)
      );
  }

  // Private method to handle errors
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      
      // Handle specific HTTP status codes
      switch (error.status) {
        case 400:
          errorMessage = 'Bad Request: Please check your input data.';
          break;
        case 401:
          errorMessage = 'Unauthorized: Please log in again.';
          break;
        case 403:
          errorMessage = 'Forbidden: You do not have permission to perform this action.';
          break;
        case 404:
          errorMessage = 'Not Found: The requested auction was not found.';
          break;
        case 500:
          errorMessage = 'Internal Server Error: Please try again later.';
          break;
      }
    }
    
    console.error('AuctionService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}