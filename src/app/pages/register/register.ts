import {
  afterRenderEffect,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

interface RegistrationRequest {
  name: string;
  email: string;
  phone: string;
  vehicle: string;
  year: string;
  category: string;
  comments: string;
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly formBuilder = inject(FormBuilder);
  private readonly formElement = viewChild<ElementRef<HTMLFormElement>>('formEl');
  private readonly successTitle = viewChild<ElementRef<HTMLHeadingElement>>('successTitle');

  constructor() {
    // Al confirmar, el formulario desaparece: llevamos el foco al panel de éxito
    // para que lectores de pantalla y teclado no se queden en <body>.
    afterRenderEffect(() => {
      if (this.registration()) {
        this.successTitle()?.nativeElement.focus();
      }
    });
  }

  readonly maxYear = new Date().getFullYear() - 25;
  readonly categories = ['Rally de regularidad', 'Concentración', 'Exhibición estática'];

  readonly submitted = signal(false);
  readonly registration = signal<RegistrationRequest | null>(null);

  private readonly classicYear = (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const year = Number(control.value);
    return Number.isInteger(year) && year >= 1900 && year <= this.maxYear
      ? null
      : { yearRange: true };
  };

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    // Acepta 600000000, 600 000 000, 600-000-000 y el prefijo +34 opcional.
    phone: [
      '',
      [Validators.required, Validators.pattern(/^(\+34\s?)?[6-9]\d{2}[\s-]?\d{3}[\s-]?\d{3}$/)],
    ],
    vehicle: ['', [Validators.required, Validators.minLength(3)]],
    year: ['', [Validators.required, this.classicYear]],
    category: ['', [Validators.required]],
    comments: ['', [Validators.maxLength(400)]],
    accept: [false, [Validators.requiredTrue]],
  });

  showError(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || this.submitted());
  }

  errorMessage(name: string): string {
    const errors = this.form.get(name)?.errors;
    if (!errors) {
      return '';
    }

    if (errors['requiredTrue']) {
      return 'Debes aceptar las bases para continuar.';
    }
    if (errors['required']) {
      return 'Este campo es obligatorio.';
    }
    if (errors['email']) {
      return 'Introduce un correo electrónico válido.';
    }
    if (errors['pattern']) {
      return 'Introduce un teléfono español de 9 dígitos.';
    }
    if (errors['minlength']) {
      return `Introduce al menos ${errors['minlength'].requiredLength} caracteres.`;
    }
    if (errors['maxlength']) {
      return `No superes los ${errors['maxlength'].requiredLength} caracteres.`;
    }
    if (errors['yearRange']) {
      return `Introduce un año entre 1900 y ${this.maxYear}.`;
    }
    return 'Revisa este campo.';
  }

  submit(): void {
    this.submitted.set(true);

    if (this.form.invalid) {
      this.formElement()
        ?.nativeElement.querySelector<HTMLElement>('[formcontrolname].ng-invalid')
        ?.focus();
      return;
    }

    const { name, email, phone, vehicle, year, category, comments } = this.form.getRawValue();
    this.registration.set({ name, email, phone, vehicle, year, category, comments });
  }

  registerAnother(): void {
    this.form.reset();
    this.submitted.set(false);
    this.registration.set(null);
  }
}
