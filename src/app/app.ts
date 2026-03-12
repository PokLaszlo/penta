import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('penta');
  le(){
    console.log("lenyomva")
  }
  fel(event:any){
    event.key==="Enter"
      ?console.log("felendegve a "+event.key+" gomb")
      :event.key===" "
        ?console.log("Lenyomtad a space gombot,hülye")
        :console.log("nem az a gomb")
  }
  nyom(){
    console.log("nyomva")
  }
}
