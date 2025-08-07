import {Component, Input, EventEmitter, Output} from '@angular/core';
import {ImageService} from '../image-gallery/image.service';
import {DataService} from '../image-gallery/data.service';
import {AppConfigService} from '../image-gallery/app-config.service';

@Component({
  selector: 'app-image-full',
  imports: [],
  templateUrl: './image-full.html',
  styleUrl: './image-full.css'
})
export class ImageFull {
  @Input() selectedImage: string | null = null;
  @Output() selectedImageChange = new EventEmitter<string | null>();

  constructor(private imageService: ImageService) {}

  close() {
    this.selectedImage = null
    this.selectedImageChange.emit(null);
  }

  getImageUrl(): string {
    if (this.selectedImage !== null) {
      return this.imageService.getImageUrl(this.selectedImage);
    } else {return ""}
  }
}
