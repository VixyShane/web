import {Component, OnInit, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ImageService} from './image-gallery/image.service';
import {DataService} from './image-gallery/data.service';
import {AppConfigService} from './image-gallery/app-config.service';
import {BabeData} from './image-gallery/babe-data.model';
import {Image} from './image/image';
import {ImageFull} from './image-full/image-full';
import {VideoFullscreenComponent} from './app-video-fullscreen/app-video-fullscreen';
import {AppDisclaimer} from './app-disclaimer/app-disclaimer';
import {initializeApp} from "firebase/app";
import {getAnalytics, Analytics, logEvent} from "firebase/analytics";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Image, ImageFull, VideoFullscreenComponent, AppDisclaimer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  data: BabeData | null = null;
  images: string[] = [];
  protected readonly title = signal('ps2');
  selectedImage: string | null = null;
  fullscreenVideo: string | null = null;
  showDonation = false;
  feedType = FeedType.ALL
  analytics: Analytics | null = null;

  firebaseConfig = {
    apiKey: "AIzaSyD54E9aU8zmguTU-egzzX5Byf7BjoqqrIQ",
    authDomain: "vixyshane.firebaseapp.com",
    projectId: "vixyshane",
    storageBucket: "vixyshane.firebasestorage.app",
    messagingSenderId: "578868981526",
    appId: "1:578868981526:web:8ccafb0fd4a8d42d522a37",
    measurementId: "G-CC1CD61JPG"
  };

  onFeedTypeChanged(feedType: FeedType) {
    console.log(feedType)
    this.feedType = feedType;
  }

  openDonation() {
    console.log('OpenDonation');
    this.showDonation = true;
  }

  getPosts(): string[] {
    switch (this.feedType) {
      case FeedType.ALL:
        return this.images
      case FeedType.PHOTOS:
        return this.images.filter(name => !this.imageService.isVideo(name));
      case FeedType.VIDEOS:
        return this.images.filter(name => this.imageService.isVideo(name));
    }
  }

  closeDonation() {
    this.showDonation = false;
  }

  constructor(
    private imageService: ImageService,
    private dataService: DataService,
    private config: AppConfigService) {
  }

  ngOnInit(): void {

    const app = initializeApp(this.firebaseConfig);
    this.analytics = getAnalytics(app);

    this.dataService.getBabeData(this.config.owner).subscribe((data) => {
      this.data = data;
    });
    this.imageService.loadImages().subscribe((names) => {
      this.images = names;
    });
    this.imageService.loadVideoConfig().subscribe((names) => {
    });
    this.imageService.loadBlockedImages().subscribe((names) => {
    });
    this.imageService.loadLikes().subscribe((names) => {
    });
    logEvent(this.analytics!!, 'User Enter');
  }

  getImageUrl(name: string): string {
    return this.imageService.getImageUrl(name);
  }

  onVideoClick(url: string | null) {
    logEvent(this.analytics!!, 'Open video', {video_name: 'url'});
    this.fullscreenVideo = url;
  }

  onImageClick(event: string | null) {
    logEvent(this.analytics!!, 'Open Image', {video_name: 'event'});
    this.selectedImage = event
  }

  protected readonly FeedType = FeedType;

  onPayed() {
    logEvent(this.analytics!!, 'Payment Done');
    window.location.reload();
  }
}

enum FeedType {
  ALL,
  PHOTOS,
  VIDEOS,
}
