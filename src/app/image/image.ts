import {Component, Input, Output, EventEmitter } from '@angular/core';
import {ImageService} from '../image-gallery/image.service';
import {DataService} from '../image-gallery/data.service';
import {AppConfigService} from '../image-gallery/app-config.service';


@Component({
  selector: 'app-image-card',
  imports: [],
  templateUrl: './image.html',
  styleUrl: './image.css'
})
export class Image {
  @Input() src!: string;
  @Output() imageClick = new EventEmitter<string>();
  @Output() videoClick = new EventEmitter<string>();
  @Output() disclaimer = new EventEmitter();

  constructor(private imageService: ImageService) {}

  isBlocked(): boolean {
     return this.imageService.blockedImages.includes(this.src)
  }
  isVideo(): boolean {
    return this.imageService.isVideo(this.src);
  }

  isLiked(): boolean {
     return this.imageService.likedImages.includes(this.src)
  }

  getImageUrl(name: string): string {
    return this.imageService.getImageUrl(name);
  }


  onLikeClick() {
    this.imageService.onImageLike(this.src).subscribe((names) => {
    });
  }

  onImageClick() {
    if (!this.isBlocked()) {
      if (!this.isVideo() ){
        this.imageClick.emit(this.src);
      } else {
        this.videoClick.emit(this.src);
      }
    } else {
      this.disclaimer.emit()
    }
  }
}
