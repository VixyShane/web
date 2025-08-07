import { Component, Input, Output, EventEmitter } from '@angular/core';
import {ImageService} from '../image-gallery/image.service';

@Component({
  selector: 'app-video-fullscreen',
  templateUrl: './app-video-fullscreen.component.html',
  styleUrls: ['./app-video-fullscreen.component.css']
})
export class VideoFullscreenComponent {
  @Input() selectedVideo: string | null = null;
  @Output() selectedVideoChange = new EventEmitter<string | null>();

  constructor(private imageService: ImageService) {}

  close() {
    this.selectedVideo = null
    this.selectedVideoChange.emit(null);
  }
  getVideoUrl(): string {
    if (this.selectedVideo !== null) {
      return this.imageService.getVideoUrl(this.selectedVideo);
    } else {return ""}
  }
}
