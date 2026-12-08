import { Component, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactMailData, MailApiService } from '@/app/services/mail-api.service';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, TranslateModule, RouterLink],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
  standalone: true,
})
export class ContactForm {
  private fb = inject(FormBuilder);
  private mailApiService = inject(MailApiService);

  isLoading = signal<boolean>(false);
  toastState = signal<{ show: boolean; type: 'success' | 'error'; message: string }>({
    show: false,
    type: 'success',
    message: '',
  });

  // The same limits as the backend's SendContactFormDto (my_nest_backend)
  readonly limits = { name: 100, email: 254, message: 5000 } as const;

  contactForm = this.fb.group({
    name: [
      '',
      [Validators.required, Validators.minLength(2), Validators.maxLength(this.limits.name)],
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(this.limits.email),
        Validators.pattern(/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/),
      ],
    ],
    message: [
      '',
      [Validators.required, Validators.minLength(10), Validators.maxLength(this.limits.message)],
    ],
    privacy: [false, [Validators.requiredTrue]],
  });

  isFieldInvalid(fieldName: string): boolean {
    const control = this.contactForm.get(fieldName);
    return !!(control && control.touched && control.invalid);
  }

  isFieldValidSuccess(fieldName: string): boolean {
    const control = this.contactForm.get(fieldName);
    return !!(control && control.touched && control.valid);
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      if (this.contactForm.get('privacy')?.invalid) {
        this.showToast('error', 'contact.privacyError');
      }
      return;
    }

    this.isLoading.set(true);

    const mailData: ContactMailData = {
      name: this.contactForm.value.name ?? '',
      email: this.contactForm.value.email ?? '',
      message: this.contactForm.value.message ?? '',
    };

    this.mailApiService.sendContactMail(mailData).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.showToast('success', 'contact.toastSuccessText');
        this.contactForm.reset({
          name: '',
          email: '',
          message: '',
          privacy: false,
        });
      },
      error: (err: unknown) => {
        console.error('contact.form.error', err);
        this.isLoading.set(false);
        this.showToast('error', 'contact.toastErrorText');
      },
    });
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toastState.set({ show: true, type, message });
    setTimeout(() => {
      this.toastState.set({ show: false, type, message: '' });
    }, 5000);
  }
}
