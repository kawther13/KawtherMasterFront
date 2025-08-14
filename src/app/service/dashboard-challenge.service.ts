import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardChallengeService {

   private baseUrl = 'http://localhost:8088/api/dashboard-challenge';

  constructor(private http: HttpClient) {}

  getParticipationStats(challengeId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${challengeId}/participation-stats`);
  }

  getParticipants(challengeId: number) {
  return this.http.get<any[]>(`${this.baseUrl}/${challengeId}/participants`);
}

  getRevenuEtContrats(challengeId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${challengeId}`);
  }

  getRevenueByProduit(challengeId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${challengeId}/revenu-par-produit`);
  }

  
  getTopClassement(challengeId: number, role: string, n: number): Observable<any> {
    let params = new HttpParams()
      .set('challengeId', challengeId.toString())
      .set('role', role)
      .set('n', n.toString());
    return this.http.get<any[]>(this.baseUrl, { params });
  }

 getClassementByCodePar(codePar: string, challengeId: number) {
  return this.http.get<any>(`${this.baseUrl}/classement/${codePar}/${challengeId}`);
}


  getConditionGain(challengeId: any, role: any) {
    return this.http.get<any>(`${this.baseUrl}/condition-gain/${challengeId}/${role}`);
  }
}
