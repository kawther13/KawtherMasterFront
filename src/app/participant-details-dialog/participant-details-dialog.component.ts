import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { DashboardChallengeService } from '../service/dashboard-challenge.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-participant-details-dialog',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule,],
  templateUrl: './participant-details-dialog.component.html',
  styleUrl: './participant-details-dialog.component.css'
})
export class ParticipantDetailsDialogComponent {

  classement: any;
  conditionGain: any;
  loading = false;
  errorMsg = '';
  pourcentage = 0;
  rang: number = 0;
  revenu: number = 0;
  contrats: number = 0;
  score: number = 0;

constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef: MatDialogRef<ParticipantDetailsDialogComponent>,private dashboardChallengeService: DashboardChallengeService) {}
ngOnInit() {
  console.log('Challenge ID:', this.data.challengeId,'',this.data.codePar,'',this.data.role);
  // Tu peux utiliser data.challengeId pour faire un appel API avec ce paramètre
  this.loadData();
  
}

  loadData() {
    this.loading = true;

    this.dashboardChallengeService.getClassementByCodePar(this.data.codePar,this.data.challengeId)
      .subscribe({
        next: res => {
          this.classement = Array.isArray(res) ? res[0] : res; // API renvoie liste
          this.rang = this.classement.rang;
          this.revenu = this.classement.totalPrime;
          this.contrats = this.classement.nombreContrats;
          this.score = this.classement.score;
        console.log("hh",this.rang  ,this.revenu,this.contrats,this.score);
          this.dashboardChallengeService.getConditionGain(this.data.challengeId, this.data.role)
            .subscribe({
              next: cond => {
                this.conditionGain = cond;
                this.calculerPourcentage();
                this.loading = false;
              },
              error: err => {
                console.error(err);
                this.errorMsg = 'Erreur lors de la récupération des conditions de gain.';
                this.loading = false;
              }
            });
        },
        error: err => {
          console.error(err);
          this.errorMsg = 'Erreur lors de la récupération du classement.';
          this.loading = false;
        }
      });
  }

  calculerPourcentage() {
    if (!this.classement || !this.conditionGain) {
      this.pourcentage = 0;
      return;
    }

    const contratPct = (this.contrats / this.conditionGain.nbrContrat) * 100;
    const primePct = (this.revenu / this.conditionGain.prime) * 100;
    this.pourcentage = Math.min(100, Math.round((contratPct + primePct) / 2));
  }

  close() {
    this.dialogRef.close();
  }
}