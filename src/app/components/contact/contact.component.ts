import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';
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

submitForm() {

  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return;
  }

  emailjs.send(

    'service_fcmdh1k',

    'template_td9jjz4',

    {

      name: this.contactForm.value.name,

      email: this.contactForm.value.email,

      subject: this.contactForm.value.subject,

      message: this.contactForm.value.message

    },

    {

      publicKey: '7P8N1IbPZZkaEyY43'

    }

  ).then(

    () => {

      alert('Message Sent Successfully!');

      this.contactForm.reset();

    },

    (error) => {

      console.log(error);

      alert('Failed to send message.');

    }

  );

}

}