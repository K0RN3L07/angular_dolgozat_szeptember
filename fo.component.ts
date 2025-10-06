import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
  orszagok = [
    {name:"Albánia", capital: "Tirana", pop: "2 930 187"},
    {name:"Andorra", capital: "Andorra la Vella", pop: "76 965"},
    {name:"Ausztria", capital: "Bécs", pop: "8 823 054"},
    {name:"Belgium", capital: "Brüsszel", pop: "11 429 336"},
    {name:"Bosznia-Hercegovina", capital: "Szarajevó", pop: "3 507 017"}
  ]
}
