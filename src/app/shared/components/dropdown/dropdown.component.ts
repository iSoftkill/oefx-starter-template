import {
  Component,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  HostListener,
  HostBinding,
  signal,
  OnChanges,
  SimpleChanges,
  OnInit,
  OnDestroy,
  inject,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type DropdownAlign = 'left' | 'right';
export type DropdownPlacement = 'bottom' | 'top' | 'auto';

/**
 * Componente reutilizable de menú desplegable (Dropdown / Flyout Menu).
 * Provee apertura/cierre controlado, detección de click-outside automático,
 * tecla ESC y posicionamiento alineado a la izquierda o derecha.
 * Soporta [placement]="'auto' | 'top' | 'bottom'" para abrirse hacia arriba cuando no hay espacio inferior.
 * Soporta [fixedPosition]="true" para evitar cortes en contenedores con overflow (tablas).
 * Soporta [fullWidth]="true" para ocupar el 100% horizontal de contenedores form-group.
 */
@Component({
  selector: 'oefa-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class OefaDropdownComponent implements OnInit, OnChanges, OnDestroy {
  private elementRef = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);

  @Input() isOpen = false;
  @Input() align: DropdownAlign = 'right';
  @Input() placement: DropdownPlacement = 'auto';
  @Input() closeOnItemClick = true;
  @Input() fixedPosition = false;
  @Input() @HostBinding('class.full-width') fullWidth = false;

  @Output() isOpenChange = new EventEmitter<boolean>();

  menuStyles = signal<Record<string, string>>({});
  isDropup = signal<boolean>(false);

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.addEventListener('click', this.handleDocumentClickCapture, true);
      document.addEventListener('scroll', this.handleScrollCapture, true);
    }
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.handleDocumentClickCapture, true);
      document.removeEventListener('scroll', this.handleScrollCapture, true);
    }
  }

  private handleDocumentClickCapture = (event: MouseEvent): void => {
    if (this.isOpen && !this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  };

  private handleScrollCapture = (): void => {
    if (this.isOpen && this.fixedPosition) {
      this.updatePosition();
    }
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']) {
      this.isOpen = changes['isOpen'].currentValue;
      if (this.isOpen) {
        this.calculatePlacement();
        if (this.fixedPosition) {
          setTimeout(() => this.updatePosition(), 0);
        }
      }
      this.cdr.markForCheck();
    }
  }

  calculatePlacement(): void {
    if (this.placement === 'top') {
      this.isDropup.set(true);
      return;
    }
    if (this.placement === 'bottom') {
      this.isDropup.set(false);
      return;
    }
    // 'auto'
    const triggerEl = this.elementRef.nativeElement.querySelector('.dropdown-trigger');
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    this.isDropup.set(spaceBelow < 260 && rect.top > 200);
  }

  updatePosition(): void {
    const triggerEl = this.elementRef.nativeElement.querySelector('.dropdown-trigger');
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    this.calculatePlacement();
    const openUp = this.isDropup();

    const styles: Record<string, string> = {
      position: 'fixed',
      top: openUp ? 'auto' : `${rect.bottom + 6}px`,
      bottom: openUp ? `${window.innerHeight - rect.top + 6}px` : 'auto',
      zIndex: '1150'
    };

    if (this.fullWidth) {
      styles['left'] = `${rect.left}px`;
      styles['width'] = `${rect.width}px`;
    } else {
      if (this.align === 'left') {
        styles['left'] = `${rect.left}px`;
      } else {
        styles['right'] = `${window.innerWidth - rect.right}px`;
      }
    }

    this.menuStyles.set(styles);
    this.cdr.markForCheck();
  }

  toggle(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.calculatePlacement();
      if (this.fixedPosition) {
        setTimeout(() => this.updatePosition(), 0);
      }
    }
    this.isOpenChange.emit(this.isOpen);
    this.cdr.markForCheck();
  }

  close(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.isOpenChange.emit(false);
      this.cdr.markForCheck();
    }
  }

  handleMenuClick(event: MouseEvent): void {
    if (this.closeOnItemClick) {
      const target = event.target as HTMLElement;
      if (target.closest('button') || target.closest('a') || target.classList.contains('dropdown-item')) {
        this.close();
      }
    }
  }

  @HostListener('document:click', ['$event'])
  handleOutsideClick(event: MouseEvent): void {
    if (this.isOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  handleEscape(): void {
    this.close();
  }

  @HostListener('window:resize')
  onWindowChange(): void {
    if (this.isOpen) {
      this.calculatePlacement();
      if (this.fixedPosition) {
        this.updatePosition();
      }
    }
  }
}
