import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { DashboardService } from '../service/dashboard.service';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(ChartDataLabels);



import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartType
} from 'chart.js';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);
@Component({
  selector: 'app-dashbord-admin',
  standalone: true,
  imports: [CommonModule,FormsModule,NgChartsModule,RouterLink],
  templateUrl: './dashbord-admin.component.html',
  styleUrl: './dashbord-admin.component.css'
})
export class DashbordAdminComponent {


  revenuDonutChart: Chart | undefined;
searchTerm: string = '';
stats: any = null;
revenuChefRegionChart: Chart | undefined;
inputFocused: boolean = false;
buttonClicked: boolean = false;
challengesEnCours: any[] = [];
  challengeSlides: any[][] = [];

  @ViewChild('carouselChallenges', { static: false }) carouselElement!: ElementRef;
constructor(private dashboardService: DashboardService,private cdr: ChangeDetectorRef) {}

 ngOnInit(): void {
    this.getChallengesEnCours();

 this.loadRevenuParChallengeChart()
  this.loadRevenuDonutChart(); 
  }

searchChallenge() {
  this.buttonClicked = true;
  if (this.searchTerm.trim()) {
    const challengeName = this.searchTerm.trim();

    this.dashboardService.getStatsByChallengeName(challengeName).subscribe({
      next: data => {
        this.stats = data;
        this.loadRevenuChefRegionChart(challengeName);
      },
      error: () => {
        this.stats = null;
        console.error('Challenge introuvable ou erreur backend.');
      }
    });
  }
}

loadRevenuChefRegionChart(challengeName: string) {
  this.dashboardService.getRevenuChefRegionByName(challengeName).subscribe(data => {
    console.log("Données reçues :", data);

    const labels = Object.keys(data);
    const valeurs = Object.values(data);

    if (this.revenuChefRegionChart) {
      this.revenuChefRegionChart.destroy();
    }

    const canvas = document.getElementById('bar-chart-grouped') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    this.revenuChefRegionChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Revenu Total',
          data: valeurs,
          backgroundColor: 'rgba(54, 162, 235, 1.6)'
        }]
      },
      options: {
         responsive: false,
        plugins: {
          legend: { display: true },
          title: { display: true, text: 'Revenu Chef Région' }
        }
      }
    });
  });
}




  getChallengesEnCours() {
    this.dashboardService.getChallengesEnCours().subscribe({
      next: (data: any[]) => {
        this.challengesEnCours = data;
        this.challengeSlides = this.chunkArray(data, 3); // Regroupe les défis par 4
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


/*** challenge encours 
  // ✅ Labels sur l'axe X (noms des challenges)
  barChartLabels: string[] = [];

  // ✅ Données du graphique (revenu total)
  barChartData: { data: any[]; label: string; backgroundColor: string }[] = [
    {
      data: [],
      label: 'Revenu Total (TND)',
      backgroundColor: '#66ccff'
    }
  ];

  // ✅ Type de graphique
  barChartType: ChartType = 'bar';

  // ✅ Options générales
  barChartOptions: ChartOptions = {
     responsive: false,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true }
    }
  };

  
loadRevenuParChallenge() {
    this.dashboardService.getRevenuParChallenge().subscribe({
      next: (res: any[]) => {
        this.barChartLabels = res.map(item => item.challengeName);
        this.barChartData[0].data = res.map(item => item.revenuTotal || 0);
      },
      error: err => {
        console.error('Erreur chargement statistiques :', err);
      }
    });
  }
  ****** */
  revenuParChallengeChart: Chart | undefined;

loadRevenuParChallengeChart() {
  this.dashboardService.getRevenuParChallenge().subscribe(data => {
    console.log("Données des challenges :", data);

    const labels = data.map(item => item.challengeName);
    const valeurs = data.map(item => item.revenuTotal);

    if (this.revenuParChallengeChart) {
      this.revenuParChallengeChart.destroy();
    }

    const canvas = document.getElementById('bar-challenge-chart') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    this.revenuParChallengeChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Revenu Total',
          data: valeurs,
          backgroundColor: 'rgba(54, 162, 235, 1.6)'
        }]
      },
      options: {
        responsive: false, 
         maintainAspectRatio: false,
        plugins: {
          legend: { display: true },
          title: { display: true, text: 'Revenu par Challenge en Cours' }
        }
      }
    });
  });
}


loadRevenuDonutChart() {
    this.dashboardService.getRevenuParChallenge().subscribe(data => {
      const labels = data.map(item => item.challengeName);
      const valeurs = data.map(item => item.revenuTotal);

      const total = valeurs.reduce((sum, val) => sum + val, 0);

      // Couleurs bleu dégradées
      const blueShades = [
        '#007bff', '#339af0', '#5cacee', '#66b3ff',
        '#99ccff', '#cce5ff', '#004085', '#0056b3',
        '#6cb2eb', '#3c8dbc'
      ];
      const colors = labels.map((_, i) => blueShades[i % blueShades.length]);

      if (this.revenuDonutChart) {
        this.revenuDonutChart.destroy();
      }

      const canvas = document.getElementById('donut-chart') as HTMLCanvasElement;
      const ctx = canvas?.getContext('2d');
      if (!ctx) return;

      this.revenuDonutChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: valeurs,
            backgroundColor: colors,
            borderColor: '#ffffff',
            borderWidth: 2
          }]
        },
        options: {
          responsive: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: '#333'
              }
            },
            title: {
              display: true,
              text: 'Répartition des Revenus par Challenge',
              color: '#003366',
              font: {
                size: 16
              }
            },
            datalabels: {
              color: '#fff',
              formatter: (value: number) => {
                const percent = (value / total * 100).toFixed(1);
                return `${percent}%`;
              },
              font: {
                weight: 'bold',
                size: 14
              }
            }
          }
        },
        plugins: [ChartDataLabels]
      });
    });
  }

}