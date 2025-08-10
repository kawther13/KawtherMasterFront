import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Pack } from '../models/pack';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PackService {

 private baseUrl = 'http://localhost:8088/packs';

  constructor(private http: HttpClient) {}

  // 🔐 Getter headers avec token JWT
  private get headers() {
    const token = localStorage.getItem('jwt');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // ✅ Récupérer tous les packs avec authentification
  getAllPacks(): Observable<Pack[]> {
    return this.http.get<Pack[]>(`${this.baseUrl}/all`, { headers: this.headers });
  }
}