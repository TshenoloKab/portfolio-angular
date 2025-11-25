import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',  // Use this selector in the template to render this component
  templateUrl: './contact.html',  // Correct path to the HTML file
  styleUrls: ['./contact.css'],  // Use styleUrls (plural)
})
export class Contact {
  // Logic for the contact form
  name: string = '';
  email: string = '';
  message: string = '';

  submitForm() {
    // Handle form submission
    console.log('Form submitted:', this.name, this.email, this.message);
  }
}

