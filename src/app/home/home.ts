import { Component, inject } from '@angular/core';
import { HousinglocationInfo } from '../housinglocationInfo';
import { Housinglocation } from "../housinglocation/housinglocation";
import { HousingService } from '../housing';

@Component({
  selector: 'app-home',
  imports: [Housinglocation],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
housingLocationList: HousinglocationInfo[] = [];
housingLocationService: HousingService = inject(HousingService);

  constructor() {
    this.housingLocationList = this.housingLocationService.getAllHousingLocations();
  }
}
