import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

declare var bootstrap: any;
declare const grecaptcha: any;

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit, AfterViewInit {
  @ViewChild('successToast') successToast!: ElementRef;
  @ViewChild('errorToast') errorToast!: ElementRef;

  contactForm: FormGroup;
  isSubmitting = false;
  Math = Math; 
  captchaToken: string = '';

  faqs = [
    {
      question: 'How can I get in touch with the Legarly support team?',
      answer: 'You can reach us via the contact form on this page, by emailing support@legarly.com, or through the live chat option on our website during business hours.'
    },
    {
      question: 'What are your customer support hours?',
      answer: 'Our support team is available Monday to Friday from 9:00 AM to 6:00 PM (WAT). We aim to respond to all inquiries within 24 hours.'
    },
    {
      question: 'Can I schedule a live demo before signing up?',
      answer: 'Yes, you can request a personalized demo by filling out the demo request form or contacting us directly. Our team will get back to you to schedule a convenient time.'
    },
    {
      question: 'Where is Legarly based?',
      answer: 'Legarly is headquartered in Nigeria, with a remote-friendly team serving legal professionals across multiple regions.'
    },
    {
      question: 'How long does it take to get a response after submitting a contact form?',
      answer: 'We typically respond within one business day. If your inquiry is urgent, we recommend using the live chat feature for faster assistance.'
    }
  ];  

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      company: ['', Validators.required],
      products: ['', Validators.required],
      challenge: ['']
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
  if (typeof grecaptcha !== 'undefined') {
    grecaptcha.ready(() => {
      grecaptcha.render('captcha-container', {
        sitekey: '6Lddy3ErAAAAAE_UGykHSjlegDnrn7WxtSaPBvAw'
      });
    });
  }
}

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }

  showToast(type: 'success' | 'error') {
    const toastEl = type === 'success' ? this.successToast.nativeElement : this.errorToast.nativeElement;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }

 onSubmit(): void {

  const token = grecaptcha.getResponse();

  if (!token) {
    alert('Please verify the reCAPTCHA');
    return;
  }

  this.captchaToken = token;

  if (this.contactForm.invalid) return;

  this.isSubmitting = true;

  const formData = new FormData();
  const formValue = this.contactForm.value;

  formData.append('First Name', formValue.firstName);
  formData.append('Last Name', formValue.lastName);
  formData.append('Email', formValue.email);
  formData.append('Phone', formValue.phone || 'N/A');
  formData.append('Company', formValue.company);
  formData.append('Product', formValue.products);
  formData.append('Challenge', formValue.challenge || 'N/A');
  formData.append('g-recaptcha-response', this.captchaToken);

  // Optional fields
  formData.append('_subject', 'New Contact Submission from Website');
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('_replyto', formValue.email);

  this.http
    .post('https://formsubmit.co/contact@whiteridgetechnologies.com', formData, { responseType: 'text' })
    .subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showToast('success');
        this.contactForm.reset();
        grecaptcha.reset();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.showToast('error');
      },
    });
}

}
