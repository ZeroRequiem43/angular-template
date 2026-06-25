import { Component } from '@angular/core';
import { CountStore } from '../../store/count.store';


@Component({
  selector: 'app-presentation',
  template: ` <div>
    <nav mat-tab-nav-bar [tabPanel]="tabPanel">
      <a mat-tab-link [routerLink]="['./todo']" routerLinkActive #rla1="routerLinkActive" [active]="rla1.isActive"
        >TODO</a
      >

      <a mat-tab-link [routerLink]="['./count']" routerLinkActive #rla2="routerLinkActive" [active]="rla2.isActive">
        Count
      </a>

      <a mat-tab-link [routerLink]="['./books']" routerLinkActive #rla3="routerLinkActive" [active]="rla3.isActive">
        Books
      </a>

      <a mat-tab-link [routerLink]="['./cart']" routerLinkActive #rla4="routerLinkActive" [active]="rla4.isActive">
        Cart
      </a>
    </nav>

    <mat-tab-nav-panel #tabPanel>
      <div>
        <router-outlet></router-outlet>
      </div>
    </mat-tab-nav-panel>
  </div>`,
  standalone: false,
  // providers: [CountStore],
})
export class PresentationComponent {}
