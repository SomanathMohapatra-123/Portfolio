import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({

      name: ['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      subject: ['', Validators.required],

      message: ['', Validators.required]

    });

  }
services : string = environment.email_service_id;
template : string = environment.email_template_id;

publicKey : string = environment.email_public_key;
submitForm() {

  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return;
  }
  alert('Message Sent Successfully!');
  this.contactForm.reset();
// console.log(environment);
// console.log(this.services);
// console.log(this.template);
// console.log(this.publicKey);
//   emailjs.send(
//     this.services,
//     this.template,
//     {
//       name: this.contactForm.value.name,
//       email: this.contactForm.value.email,
//       subject: this.contactForm.value.subject,
//       message: this.contactForm.value.message

//     },
//     {
//       publicKey: this.publicKey
//     }

//   ).then(

//     () => {

//       alert('Message Sent Successfully!');

//       this.contactForm.reset();

//     },

//     (error) => {

//       console.log(error);

//       alert('Failed to send message.');

//     }

//   );

}

}