import { Component} from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  title = 'Dino';

  //receiver from child
  resu_onoff:boolean = false;
  emittedDataByChild(data:boolean) {
    this.resu_onoff = data;
  }

}
