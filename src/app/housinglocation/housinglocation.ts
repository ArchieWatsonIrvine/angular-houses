import { Component, input } from '@angular/core';
import { HousinglocationInfo } from '../housinglocationInfo';

@Component({
  selector: 'app-housinglocation',
  templateUrl: './housinglocation.html',
  styleUrl: './housinglocation.css',
})
export class Housinglocation {
  housingLocation = input.required<HousinglocationInfo>();
}
