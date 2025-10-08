import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { JsonPipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-validations',
  imports: [ReactiveFormsModule, NgIf, JsonPipe],
  templateUrl: './validations.component.html',
  styleUrl: './validations.component.scss',
})
export class ValidationsComponent {
  frm: FormGroup;

  constructor(private formbuilder: FormBuilder) {
    this.frm = formbuilder.group({
      name: ['', [Validators.required]],
      surname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get name() {
    return this.frm.get('name');
  }

  get email() {
    return this.frm.get('email');
  }
  onSubmit(data) {
    console.log(data);
  }

  disable() {
    this.frm.get('email').disable();
  }
  enable() {
    this.frm.get('email').enable();
  }
}
