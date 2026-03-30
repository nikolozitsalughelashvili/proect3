import { Component } from '@angular/core';
import { Contacts } from './contacts/contacts';
import { SocialLinks } from './social-links/social-links';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [Contacts, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}
