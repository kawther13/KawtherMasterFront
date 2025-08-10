import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { Swiper } from 'swiper/types';
import { DashboardService } from '../service/dashboard.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule,FormsModule,DatePipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent {
  challengesEnCours: any[] = [];
  challengeSlides: any[][] = [];

  @ViewChild('carouselChallenges', { static: false }) carouselElement!: ElementRef;

  constructor(private dashboardService: DashboardService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getChallengesEnCours();
  }


  getChallengesEnCours() {
    this.dashboardService.getChallengesEnCours().subscribe({
      next: (data: any[]) => {
        this.challengesEnCours = data;
        this.challengeSlides = this.chunkArray(data, 4); // Regroupe les défis par 4
        // Met à jour la vue après le chargement des données
        this.cdr.detectChanges();
        // Réinitialise le carousel si nécessaire
       
      },
      error: () => {
        this.challengesEnCours = [];
        this.challengeSlides = [];
        this.cdr.detectChanges();
      }
    });
  }

  private chunkArray(arr: any[], size: number): any[][] {
    const res = [];
    for (let i = 0; i < arr.length; i += size) {
      res.push(arr.slice(i, i + size));
    }
    return res;
  }

  
}