import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Country {
  name: {
    common: string;
  };
}

declare var bootstrap: any;
declare const grecaptcha: any;

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrls: ['./demo.component.css']
})
export class DemoComponent implements OnInit, AfterViewInit {
  @ViewChild('successToast') successToast!: ElementRef;
  @ViewChild('errorToast') errorToast!: ElementRef;

  
  demoForm: FormGroup;
  countries: string[] = [];
  firmSizes = [
    '1-10 employees',
    '11-50 employees',
    '51-200 employees',
    '201+ employees'
  ];
  isSubmitting = false;
  captchaToken: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.demoForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      company: ['', Validators.required],
      country: ['', Validators.required],
      firmSize: ['', Validators.required],
      message: ['']
    });
  }

  ngOnInit(): void {
    this.loadCountries();
  }

  ngAfterViewInit(): void {
  if (typeof grecaptcha !== 'undefined') {
    grecaptcha.ready(() => {
      grecaptcha.render('captcha-container', {
        sitekey: '6Lddy3ErAAAAAE_UGykHSjlegDnrn7WxtSaPBvAw'
      });
    });
  }
}

  loadCountries() {
  this.http.get<any[]>('https://restcountries.com/v3.1/all?fields=name,flags,cca2')
    .subscribe({
      next: (data) => {
        this.countries = data
          .map(country => country.name.common)
          .sort((a, b) => a.localeCompare(b));
      },
      error: (error) => {
        console.error('Error loading countries:', error);
      }
    });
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

  if (this.demoForm.invalid) {
    this.markFormGroupTouched(this.demoForm);
    return;
  }

  this.isSubmitting = true;

  const formValue = this.demoForm.value;
  const formData = new FormData();

  formData.append('First Name', formValue.firstName);
  formData.append('Last Name', formValue.lastName);
  formData.append('Email', formValue.email);
  formData.append('Phone', formValue.phone);
  formData.append('Company', formValue.company);
  formData.append('Country', formValue.country);
  formData.append('Firm Size', formValue.firmSize);
  formData.append('Message', formValue.message || 'N/A');
  formData.append('g-recaptcha-response', this.captchaToken);

  // Optional Formsubmit config
  formData.append('_subject', 'New Demo Form Submission');
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('_replyto', formValue.email);

  this.http
    .post('https://formsubmit.co/contact@whiteridgetechnologies.com', formData, { responseType: 'text' })
    .subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showToast('success');
        this.demoForm.reset();
        grecaptcha.reset();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.showToast('error');
      },
    });
}



  // Helper method to mark all controls as touched
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Helper methods for form validation
  isFieldInvalid(fieldName: string): boolean {
    const field = this.demoForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  getErrorMessage(fieldName: string): string {
    const control = this.demoForm.get(fieldName);
    if (!control) return '';

    if (control.hasError('required')) {
      return 'This field is required';
    }
    if (control.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (control.hasError('minlength')) {
      return 'This field is too short';
    }
    if (control.hasError('pattern')) {
      return 'Please enter a valid phone number';
    }

    return '';
  }
}
