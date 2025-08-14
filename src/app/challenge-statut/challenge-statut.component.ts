import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-challenge-statut',
  standalone: true,
  imports: [MatDialogModule,CommonModule],
  templateUrl: './challenge-statut.component.html',
  styleUrl: './challenge-statut.component.css'
})
export class ChallengeStatutComponent {

 statusLabel = '';

  constructor(private router: Router,
    public dialogRef: MatDialogRef<ChallengeStatutComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.statusLabel =
      data.status === 'ACCEPTE' ? 'Challenges Acceptés' :
      data.status === 'REFUSE' ? 'Challenges Refusés' : 'Challenges en attente';
  }

  close() {
    this.dialogRef.close();
  }

    viewChallenge(challenge: any): void {
   this.router.navigate(['/home/view', challenge.id]);
  }
  
}