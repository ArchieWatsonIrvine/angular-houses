import { Component, input } from '@angular/core';
import { HousinglocationInfo } from '../housinglocationInfo';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-housinglocation',
  standalone: true,
  templateUrl: './housinglocation.html',
  styleUrl: './housinglocation.css',
  imports: [RouterLink],
})
export class Housinglocation {
  housingLocation = input.required<HousinglocationInfo>();
}
