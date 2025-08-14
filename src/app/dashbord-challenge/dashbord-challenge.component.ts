import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DashboardChallengeService } from '../service/dashboard-challenge.service';
import { CommonModule } from '@angular/common';

import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Chart, ChartConfiguration } from 'chart.js';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ParticipantDetailsDialogComponent } from '../participant-details-dialog/participant-details-dialog.component';
@Component({
  selector: 'app-dashbord-challenge',
  standalone: true,
  imports: [CommonModule,
   // Obligatoire pour Material
    HttpClientModule,
    MatCardModule,
    MatProgressSpinnerModule,MatTableModule,
    MatPaginatorModule,
    MatCardModule,FormsModule, MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    FormsModule],
  templateUrl: './dashbord-challenge.component.html',
  styleUrl: './dashbord-challenge.component.css'
})
export class DashbordChallengeComponent {

    role: string = 'agent';  
  n: number = 5;           

  classementList: any[] = [];
  roles: string[] = ['AGENT', 'SALARIE', 'chefAgence', 'chefRegion'];
@ViewChild('donutChart') donutChart!: ElementRef<HTMLCanvasElement>;
  chart!: Chart;
  
  errorMsg = '';
  challengeId!: number;
  stats: any = null;
  loading = true;

  revenuTotal = 0;
  contratsAgents = 0;
  contratsSalaries = 0;
  // Tu n'utilises plus dataSource de MatTableDataSource pour la table Bootstrap
  // dataSource = new MatTableDataSource<any>([]); // <-- Supprimer

  participants: any[] = [];
  pagedData: any[] = [];
  pageSize = 3;
  currentPage = 0;

  displayedColumns: string[] = ['codePar', 'nom', 'role', 'etat']; // utile si tu réutilises mat-table

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private route: ActivatedRoute, private dashboardService: DashboardChallengeService,private dialog: MatDialog) { }

  ngOnInit(): void {
    this.challengeId = +this.route.snapshot.paramMap.get('id')!;
    console.log('ID challenge reçu:', this.challengeId);

    this.getParticipants();
    this.getNbrparticicpant();
    this. loadChartData();
  this.getsatat();
    
  }

  getNbrparticicpant() {
    this.dashboardService.getParticipationStats(this.challengeId).subscribe({
      next: (data) => {
        console.log("gggg")
        this.stats = data;
        this.loading = false;
        console.log(this.stats);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

 getParticipants() {
  this.dashboardService.getParticipants(this.challengeId).subscribe((data:any) => {
    console.log('Data reçue:', data);
    this.participants = data;
    this.currentPage = 0;
    this.updatePagedData();
  });
}
  updatePagedData() {
    const startIndex = this.currentPage * this.pageSize;
    this.pagedData = this.participants.slice(startIndex, startIndex + this.pageSize);
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.updatePagedData();
  }


 getsatat() {
   this.dashboardService.getRevenuEtContrats(this.challengeId).subscribe({
      next: data => {
        this.revenuTotal = data.revenuTotal ?? 0;
        this.contratsAgents = data.contratsAgents ?? 0;
        this.contratsSalaries = data.contratsSalaries ?? 0;
        this.loading = false;
      },
      error: err => {
        console.error('Erreur API stats', err);
        this.loading = false;
      }
    });
  }


  /******** */

  loadChartData() {
    this.loading = true;
    this.errorMsg = '';
    this.dashboardService.getRevenueByProduit(this.challengeId).subscribe({
      next: (data: any) => {
        this.loading = false;
        this.createChart(data);
      },
      error: err => {
        this.loading = false;
        this.errorMsg = 'Erreur lors du chargement des données';
        console.error(err);
      }
    });
  }

  createChart(data: any) {
    if (this.chart) {
      this.chart.destroy();
    }

  // Forcer le type number[]
  const values = Object.values(data).map(v => Number(v));
    const labels = Object.keys(data);
    

    const colors = [
      '#007bff', '#28a745', '#ffc107', '#dc3545', '#17a2b8',
      '#6f42c1', '#fd7e14', '#20c997', '#6610f2', '#e83e8c'
    ];

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: values,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((a: any, b: any) => a + b, 0);
                const percent = ((value / total) * 100).toFixed(2);
                return `${label}: ${value} (${percent}%)`;
              }
            }
          }
        }
      }
    };

    const ctx = this.donutChart.nativeElement.getContext('2d');
    if (ctx) {
      this.chart = new Chart(ctx, config);
    }
  }

/************* */
loadClassement() {
    if (!this.challengeId) {
      alert('Challenge ID introuvable dans l\'URL.');
      return;
    }
    if (!this.role) {
      alert('Veuillez sélectionner un rôle.');
      return;
    }
    if (!this.n || this.n < 1) {
      alert('Veuillez saisir un nombre valide pour Top N.');
      return;
    }

    this.dashboardService.getTopClassement(this.challengeId, this.role, this.n)
      .subscribe(data => this.classementList = data);
  }
  /********************* */
openDialog(p: any, challengeId: number): void {
  this.dialog.open(ParticipantDetailsDialogComponent, {
    width: '800px', maxWidth: '95vw', // ✅ important pour les écrans plus petits
      disableClose: true,
      panelClass: 'stepper-dialog-panel',
    data: {
      codePar: p.codePar,
      role: p.role,
      challengeId: challengeId  // <== tu passes ici l'id du challenge
    }
  });
}


}