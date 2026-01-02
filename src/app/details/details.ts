import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousinglocationInfo } from '../housinglocationInfo';
import { HousingService } from '../housing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
    route: ActivatedRoute = inject(ActivatedRoute);
    housingLocation: HousinglocationInfo | undefined;
    housingService = inject(HousingService);
    applyForm = new FormGroup({
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      email: new FormControl('')
    });

    submitApplication() {
      this.housingService.submitApplication(
        this.applyForm.value.firstName ?? '',
        this.applyForm.value.lastName ?? '',
        this.applyForm.value.email ?? ''
      );
    }

    constructor() {
    const housingLocationId = parseInt(this.route.snapshot.params['id'], 10);
    this.housingService.getHousingLocationById(housingLocationId).subscribe((housingLocation) => {
      this.housingLocation = housingLocation;
    });
  }
}
