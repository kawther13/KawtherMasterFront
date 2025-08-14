import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashbordParService {

   private apiUrl = 'http://localhost:8088/api/partic'; 

  constructor(private http: HttpClient) {}


  getChallengesAcceptees(codePar: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/participant/${codePar}/challenges-acceptees`);
}
getStats(codePar: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/participant/${codePar}/stats`);
}
getProductsByParticipant(participantId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/participant/${participantId}/products`);
  }

  getStatsByParticipant(codePar: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats/${codePar}`);
  }

  getRevenuParProduitParSemaine(codePar: string) {
    return this.http.get<any[]>(`${this.apiUrl}/revenu-semaine/${codePar}`);
  }

  // dashboard.service.ts
getChallengesByStatus(codePar: string, status: string) {
  return this.http.get<any[]>(`${this.apiUrl}/challenges?codePar=${codePar}&status=${status}`);
}

}
