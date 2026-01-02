import { inject, Injectable } from '@angular/core';
import { HousinglocationInfo } from './housinglocationInfo';
import { get } from 'node:http';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  url = 'http://localhost:3000/locations';
  private http = inject(HttpClient);

  getAllHousingLocations(): Observable<HousinglocationInfo[]> {
    return this.http.get<HousinglocationInfo[]>(this.url);
  }
  getHousingLocationById(id: number): Observable<HousinglocationInfo> {
    return this.http.get<HousinglocationInfo>(`${this.url}?id=${encodeURIComponent(id)}`);
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Application submitted: ${firstName} ${lastName}, ${email}`
    );
  }
}
