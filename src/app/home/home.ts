import { Component, inject, Input, input } from '@angular/core';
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
  filteredLocationList: HousinglocationInfo[] = [];

  constructor() {
    this.housingLocationService.getAllHousingLocations().subscribe((housingLocationList: HousinglocationInfo[]) => {
      this.housingLocationList = housingLocationList;
      this.filteredLocationList = housingLocationList;
    });
  }

  filterResults(city: string) {
    if(!city){
      this.filteredLocationList = this.housingLocationList;
      return;
    }
    this.filteredLocationList = this.housingLocationList.filter(location =>
      location.city.toLowerCase().includes(city.toLowerCase())
    );
  }
}