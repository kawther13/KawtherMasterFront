import { Component } from '@angular/core';
import { DashbordParService } from '../service/dashbord-par.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { Chart, ChartOptions } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { MatDialog } from '@angular/material/dialog';
import { ChallengeStatutComponent } from '../challenge-statut/challenge-statut.component';


@Component({
  selector: 'app-dashbord-par',
  standalone: true,
  imports: [RouterLink, CommonModule,MatCardModule,NgChartsModule
   ],
  templateUrl: './dashbord-par.component.html',
  styleUrl: './dashbord-par.component.css'
})
export class DashbordParComponent {

challengeSlides: any[][] = [];
CodePar='AG001'

  constructor(private participationService:DashbordParService,private dialog: MatDialog)  {}

  ngOnInit() {
    
    this.LoadChallengePart();
    this.loadNbrCh();
    this.loadDonutChart();
    this.LoadhNbretRev();
    this.SatatVente();
  }

  LoadChallengePart(){
    this.participationService.getChallengesAcceptees(this.CodePar).subscribe(challenges => {
      this.challengeSlides = [];
      for (let i = 0; i < challenges.length; i += 3) {
        this.challengeSlides.push(challenges.slice(i, i + 3));
      }
    });
  }
  
/***************************** */

  stats = { accepte: 0, refuse: 0, enAttente: 0 };
  loadNbrCh(){
     this.participationService.getStats(this.CodePar).subscribe(data => {
      this.stats = data;
    });
  }


/**** */


  loading = true;
donutChart: any;


loadDonutChart() {
  this.participationService.getProductsByParticipant(this.CodePar).subscribe(data => {
    console.log("Données reçues :", data);

    // data attendu : [{ produit: 'Auto', total: 5 }, { produit: 'Maison', total: 3 }, ...]
    const labels = data.map(d => d.produit);
    const valeurs = data.map(d => d.total);

    // Détruire le chart existant si nécessaire
    if (this.donutChart) {
      this.donutChart.destroy();
    }

    const canvas = document.getElementById('donut-chart') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    this.donutChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: valeurs,
          backgroundColor: [
            '#4caf50', // vert
            '#f44336', // rouge
            '#ff9800', // orange
            '#2196f3', // bleu
            '#9c27b0', // violet
            '#ffc107'  // jaune
          ]
        }]
      },
      options: {
        responsive: false,
        plugins: {
          legend: { display: true, position: 'bottom' },
          title: { display: true, text: 'Produits vendus' },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.raw}`;
              }
            }
          }
        }
      }
    });
  });
}


/******************** */

   totalContrats: number = 0;
  revenuTotal: number = 0;



  LoadhNbretRev(){
    // ici tu mets le code du participant
    this.participationService.getStatsByParticipant(this.CodePar).subscribe(data => {
      this.totalContrats = data.totalContrats;
      this.revenuTotal = data.revenuTotal;
    });
  }

/******************** */

 ventesChart: any;

  SatatVente() {
 
    // à remplacer par code réel
    this.participationService.getRevenuParProduitParSemaine(this.CodePar).subscribe(data => {
      const semaines = [...new Set(data.map(d => d.semaine))];
      const produits = [...new Set(data.map(d => d.produit))];

      const datasets = produits.map(prod => ({
        label: prod,
        data: semaines.map(sem => {
          const found = data.find(d => d.semaine === sem && d.produit === prod);
          return found ? found.revenuTotal : 0;
        }),
        fill: false,
        borderColor: this.randomColor(),
        tension: 0.1
      }));

      const ctx = (document.getElementById('ventes-semaine-chart') as HTMLCanvasElement).getContext('2d');
      if (this.ventesChart) this.ventesChart.destroy();

      this.ventesChart = new Chart(ctx!, {
        type: 'line',
        data: { labels: semaines, datasets: datasets },
        options: {
          responsive: true,
          plugins: { title: { display: true, text: 'Évolution des ventes par semaine' } }
        }
      });
    });
  }

  randomColor() {
    return `hsl(${Math.random() * 360}, 70%, 50%)`;
  } 
/**************** */
openChallengesDialog(status: string) {  const codePar = 'P001'; // remplacer par le code réel du participant connecté
  this.participationService.getChallengesByStatus(this.CodePar, status).subscribe(data => {
    this.dialog.open(ChallengeStatutComponent, {
      width: '500px',
      data: {
        challenges: data,
        status
      }
    });
  });
}

}