import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { iconClose } from '../../../const/const';

@Component({
  selector: 'app-movie-component',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatChipsModule, MatIconModule],
  templateUrl: './movie-component.html',
  styleUrl: './movie-component.scss',
})
export class MovieComponent {
  constructor(
    private dialogRef: MatDialogRef<MovieComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ) {
    iconRegistry.addSvgIconLiteral('iconClose', sanitizer.bypassSecurityTrustHtml(iconClose));
  }

  close() {
    this.dialogRef.close();
  }
}
