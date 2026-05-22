import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements OnInit {
  translate_form = 0;
  active_form_Id = 0;
  translate_next_arrow = '';
  hideLogForm = '';
  moveRegInfo = '';
  translate_login_form = '';
  translate_logo = '';
  showLoginText = '';
  constructor() {}

  ngOnInit(): void {}
  nextForm(form: any) {
    if (form.classList.contains('first-form')) {
      this.active_form_Id = 1;
    } else if (form.classList.contains('second-form')) {
      this.active_form_Id = 2;
      this.translate_next_arrow = 'translate-left';
    }
    document.querySelector('.active-form')?.classList.remove('active-form');
    document
      .getElementById('stepper_' + (this.active_form_Id + 1).toString())
      ?.classList.add('active-form');
    this.translate_form = 3 + (this.active_form_Id - 1) * -45;
    setTimeout(() => {
      this.translate_form = -45 * this.active_form_Id;
    }, 350);
  }
  prevForm(form: any) {
    document.querySelector('.active-form')?.classList.remove('active-form');
    document
      .getElementById('stepper_' + this.active_form_Id)
      ?.classList.add('active-form');
    if (form.classList.contains('second-form')) {
      this.active_form_Id = 0;
    } else if (form.classList.contains('third-form')) {
      this.active_form_Id = 1;
      this.translate_next_arrow = 'translate-right';
    }
    this.translate_form = -3 + (this.active_form_Id + 1) * -45;
    setTimeout(() => {
      this.translate_form = -45 * this.active_form_Id;
    }, 350);
  }
  submitForm() {}
}
