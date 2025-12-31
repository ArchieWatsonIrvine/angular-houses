import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Housinglocation } from "./housinglocation/housinglocation";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Housinglocation, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular houses');
}
