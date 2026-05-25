import { Component } from '@angular/core';
import { ProductComponent } from './pages/product/product.component';

@Component({
selector:'app-root',
imports:[ProductComponent],
templateUrl:'./app.component.html'
})
export class AppComponent{

}