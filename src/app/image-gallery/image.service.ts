import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {EMPTY, map, Observable, tap} from 'rxjs';
import {AppConfigService} from './app-config.service';
import {PaymentData, Result} from './babe-data.model';
import {environment} from '../../environments/environment';

const server = environment.server;

@Injectable({providedIn: 'root'})
export class ImageService {
  public imageNames: string[] = [];
  public likedImages: string[] = [];
  public videos: Map<string, string> = new Map();
  public blockedImages: string[] = [];

  constructor(
    private http: HttpClient,
    private config: AppConfigService
  ) {
  }

  getClientId(): string {
    if (typeof window === 'undefined') return ''; // SSR: вернём пустую строку

    let clientId = localStorage.getItem('clientId');
    if (!clientId) {
      clientId = crypto.randomUUID();
      localStorage.setItem('clientId', clientId);
    }
    console.log('clientId')
    return clientId;
  }

  isVideo(src: string): boolean {
    const video = this.videos.get(src);

    return video !== undefined && video !== null;
  }

  loadImages(): Observable<string[]> {
    const user = this.config.owner;
    const url = `${server}${user}/images`;
    console.log(url)
    return this.http.get<string[]>(url).pipe(
      tap((names) => this.imageNames = names)
    );
  }

  loadLikes(): Observable<string[]> {
    const clientId = this.getClientId()
    if (clientId === '') {
      return EMPTY
    }
    const user = this.config.owner;
    const url = `${server}${user}/users/likes/${clientId}`;
    console.log(url)
    return this.http.get<string[]>(url).pipe(
      tap((names) => this.likedImages = names));
  }

  loadVideoConfig(): Observable<Map<string, string>> {
    const user = this.config.owner;
    const url = `${server}${user}/videos`;

    return this.http.get<{ [key: string]: string }>(url).pipe(
      map(response => new Map(Object.entries(response))), // убрал `videos`
      tap(videoMap => this.videos = videoMap)
    );
  }

  loadBlockedImages(): Observable<string[]> {
    const clientId = this.getClientId()
    if (clientId === '') {
      return EMPTY
    }
    const user = this.config.owner;
    const url = `${server}${user}/images/blocked/${clientId}`;
    console.log(url)
    return this.http.get<string[]>(url).pipe(
      tap((names) => this.blockedImages = names));
  }

  getImageUrl(name: string): string {
    const clientId = this.getClientId()
    if (clientId === '') {
      return ""
    }

    return `${server}${this.config.owner}/uploads/images/${name}/${clientId}`;
  }

  getVideoUrl(name: string): string {
    const clientId = this.getClientId()
    if (clientId === '') {
      return ""
    }
    console.log(`${server}${this.config.owner}/uploads/videos/${name}/${clientId}`)
    return `${server}${this.config.owner}/uploads/videos/${name}/${clientId}`;
  }


  onImageLike(src: string): Observable<string> {
    const clientId = this.getClientId()
    if (clientId === '') {
      return EMPTY
    }
    if (!this.likedImages.includes(src)) {
      this.likedImages.push(src);
    } else {
      const index = this.likedImages.indexOf(src);
      if (index !== -1) {
        this.likedImages.splice(index, 1);
      }
    }

    const url = `${server}${this.config.owner}/users/like/${src}/${clientId}`;
    console.log(url)
    return this.http.get<string>(url).pipe(
      tap((names) =>
        console.log(names)
      )
    );
  }

  onPayed(data: PaymentData) {
    const clientId = this.getClientId()
    if (clientId === '') {
      return EMPTY
    }
    const url = `${server}${this.config.owner}/users/payment/${clientId}`;
    console.log("onPayed " + url)
    return this.http.post<Result>(url, data, {
      headers: {'Content-Type': 'application/json'}
    }).pipe(
      tap((responce) =>
        responce.success
      )
    );
  }
}
