import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output,
  ChangeDetectorRef,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type RadioSize = 'sm' | 'md' | 'lg';
export type RadioVariant = 'standard' | 'card';

let nextRadioId = 0;

@Component({
  selector: 'oefa-radio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio.component.html',
  styleUrls: ['./radio.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OefaRadioComponent),
      multi: true
    }
  ]
})
export class OefaRadioComponent implements ControlValueAccessor {
  private cdr = inject(ChangeDetectorRef);

  @Input() value: any;
  @Input() label: string = '';
  @Input() description?: string;
  @Input() name?: string;
  @Input() disabled: boolean = false;
  @Input() size: RadioSize = 'md';
  @Input() variant: RadioVariant = 'standard';
  @Input() inputId: string = `oefa-radio-${++nextRadioId}`;
  @Input() required: boolean = false;

  @Output() onChange = new EventEmitter<{ value: any; originalEvent: Event }>();

  model: any = null;
  focused: boolean = false;

  private onModelChange: (val: any) => void = () => {};
  private onModelTouched: () => void = () => {};

  get isChecked(): boolean {
    return this.model === this.value;
  }

  writeValue(val: any): void {
    this.model = val;
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (val: any) => void): void {
    this.onModelChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onModelTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  select(event: Event): void {
    if (this.disabled) {
      return;
    }

    event.preventDefault();
    if (this.model !== this.value) {
      this.model = this.value;
      this.onModelChange(this.value);
      this.onModelTouched();
      this.onChange.emit({
        value: this.value,
        originalEvent: event
      });
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.select(event);
    }
  }

  onFocus(): void {
    this.focused = true;
  }

  onBlur(): void {
    this.focused = false;
    this.onModelTouched();
  }
}

