import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ElementRef,
  inject,
  OnDestroy
} from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { OefaButtonComponent } from '../button/button.component';
import { OefaIconButtonComponent } from '../icon-button/icon-button.component';

export type ModalVariant = 'default' | 'danger' | 'info' | 'success' | 'warning';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

@Component({
  selector: 'oefa-modal',
  standalone: true,
  imports: [CommonModule, OefaButtonComponent, OefaIconButtonComponent],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class OefaModalComponent implements OnDestroy {
  private elementRef = inject(ElementRef);
  private document = inject(DOCUMENT);
  private previousFocusedElement: HTMLElement | null = null;
  private _isOpen: boolean = false;

  @Input()
  set isOpen(value: boolean) {
    const wasOpen = this._isOpen;
    this._isOpen = value;
    if (value && !wasOpen) {
      this.onModalOpen();
    } else if (!value && wasOpen) {
      this.onModalClose();
    }
  }
  get isOpen(): boolean {
    return this._isOpen;
  }

  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() variant: ModalVariant = 'default';
  @Input() size: ModalSize = 'md';
  @Input() confirmText?: string;
  @Input() cancelText?: string;
  @Input() confirmVariant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'excel';
  @Input() showCloseButton: boolean = true;
  @Input() showFooter: boolean = true;
  @Input() loading: boolean = false;
  @Input() closeOnBackdrop: boolean = true;

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  get computedConfirmVariant(): 'primary' | 'secondary' | 'danger' | 'ghost' | 'excel' {
    if (this.confirmVariant) return this.confirmVariant;
    if (this.variant === 'danger') return 'danger';
    return 'primary';
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen) return;

    if (event.key === 'Escape' && this.showCloseButton) {
      event.preventDefault();
      this.onClose();
      return;
    }

    if (event.key === 'Tab') {
      this.handleTabKey(event);
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target !== event.currentTarget) return;
    if (this.closeOnBackdrop && this.showCloseButton) {
      this.onClose();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  onCancel(): void {
    this.cancel.emit();
    this.close.emit();
  }

  onConfirm(): void {
    this.confirm.emit();
  }

  ngOnDestroy(): void {
    if (this._isOpen) {
      this.onModalClose();
    }
  }

  // ── Gestión Accesible de Foco (WCAG 2.2 / Focus Trap) ──

  private onModalOpen(): void {
    if (typeof this.document !== 'undefined') {
      this.previousFocusedElement = this.document.activeElement as HTMLElement;
    }

    // Esperar al ciclo de render para que el contenido proyectado esté en el DOM
    setTimeout(() => {
      this.focusInitialElement();
    }, 60);
  }

  private onModalClose(): void {
    if (this.previousFocusedElement && typeof this.previousFocusedElement.focus === 'function') {
      this.previousFocusedElement.focus();
    }
    this.previousFocusedElement = null;
  }

  private focusInitialElement(): void {
    const host = this.elementRef.nativeElement as HTMLElement;
    const modalCard = host.querySelector('.oefa-modal-card') as HTMLElement;
    if (!modalCard) return;

    const focusables = this.getFocusableElements(modalCard);
    if (focusables.length === 0) return;

    // Prioridad 1: Elemento con atributo [autofocus]
    const autofocusEl = modalCard.querySelector<HTMLElement>('[autofocus]');
    if (autofocusEl && focusables.includes(autofocusEl)) {
      autofocusEl.focus();
      return;
    }

    // Prioridad 2: Primer campo interactivo del cuerpo (input, select, textarea)
    const modalBody = modalCard.querySelector('.modal-body');
    if (modalBody) {
      const bodyInputs = Array.from(modalBody.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0);
      if (bodyInputs.length > 0) {
        bodyInputs[0].focus();
        return;
      }
    }

    // Prioridad 3: Primer elemento focable (botón cerrar, confirmar, etc.)
    focusables[0].focus();
  }

  private handleTabKey(event: KeyboardEvent): void {
    const host = this.elementRef.nativeElement as HTMLElement;
    const modalCard = host.querySelector('.oefa-modal-card') as HTMLElement;
    if (!modalCard) return;

    const focusables = this.getFocusableElements(modalCard);
    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusables[0];
    const lastElement = focusables[focusables.length - 1];
    const activeElement = this.document.activeElement as HTMLElement;

    if (event.shiftKey) {
      // Shift + Tab: Si está en el primer elemento o fuera del modal, saltar al último
      if (activeElement === firstElement || !modalCard.contains(activeElement)) {
        lastElement.focus();
        event.preventDefault();
      }
    } else {
      // Tab: Si está en el último elemento o fuera del modal, saltar al primero
      if (activeElement === lastElement || !modalCard.contains(activeElement)) {
        firstElement.focus();
        event.preventDefault();
      }
    }
  }

  private getFocusableElements(container: HTMLElement): HTMLElement[] {
    const elements = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    return elements.filter(el => {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
    });
  }
}
