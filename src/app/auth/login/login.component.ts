import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  isLogin = true;
  showPassword = false;
  authForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.authForm = this.fb.group({
      name: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.updateFormValidation();
  }

  toggleAuthMode(): void {
    this.isLogin = !this.isLogin;
    this.updateFormValidation();
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  updateFormValidation(): void {
    const nameControl = this.authForm.get('name');
    if (this.isLogin) {
      nameControl?.clearValidators();
    } else {
      nameControl?.setValidators([Validators.required]);
    }
    nameControl?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.authForm.valid) {
      console.log(this.authForm.value);
      // Implement authentication logic here
    }
  }
}