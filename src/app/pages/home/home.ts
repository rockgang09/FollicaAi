import { Component, OnDestroy, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  encapsulation: ViewEncapsulation.None
})
export class Home implements OnDestroy {
  previewImage: string | null = null;
  isAnalyzing = false;
  analysisComplete = false;
  progress = 0;
  isDragOver = false;

  private progressTimer: number | null = null;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(): void {
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  handleFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    if (file) {
      this.handleFile(file);
    }
    input.value = '';
  }

  openCamera(): void {
    window.alert('Camera capture is not enabled in this demo. Please use the file upload option.');
  }

  viewReport(): void {
    window.alert('This is a demo report placeholder. No real analysis is performed yet.');
  }

  scrollToUpload(): void {
    const uploadSection = document.querySelector('.upload-section');
    uploadSection?.scrollIntoView({ behavior: 'smooth' });
  }

  ngOnDestroy(): void {
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private handleFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      window.alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.previewImage = typeof reader.result === 'string' ? reader.result : null;
      this.startAnalysis();
    };
    reader.readAsDataURL(file);
  }

  private startAnalysis(): void {
    this.isAnalyzing = true;
    this.analysisComplete = false;
    this.progress = 0;

    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
    }

    this.progressTimer = window.setInterval(() => {
      this.progress += Math.random() * 15;
      if (this.progress >= 100) {
        this.progress = 100;
        if (this.progressTimer !== null) {
          window.clearInterval(this.progressTimer);
          this.progressTimer = null;
        }
        window.setTimeout(() => this.finishAnalysis(), 500);
      }
    }, 200);
  }

  private finishAnalysis(): void {
    this.isAnalyzing = false;
    this.analysisComplete = true;
  }
}
