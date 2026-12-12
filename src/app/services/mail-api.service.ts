import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactMailData {
  name: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class MailApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://my-nest-backend-vrot.onrender.com';

  sendContactMail(data: ContactMailData): Observable<any> {
    return this.http.post(`${this.baseUrl}/mail/contact`, data);
  }

  /**
   * The free Render instance sleeps when idle and needs about a minute to start.
   * Pinging it as soon as someone opens the site wakes it up in the background,
   * so the contact form responds quickly by the time the visitor uses it.
   */
  wakeUp(): void {
    this.http.get(`${this.baseUrl}/ping`, { responseType: 'text' }).subscribe({
      error: () => {
        // Ignored on purpose: this request only wakes the backend.
      },
    });
  }
}
