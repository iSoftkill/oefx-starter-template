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

export type CheckboxSize = 'sm' | 'md' | 'lg';
export type CheckboxVariant = 'standard' | 'card';

let nextUniqueId = 0;

@Component({
  selector: 'oefa-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OefaCheckboxComponent),
      multi: true
    }
  ]
})
export class OefaCheckboxComponent implements ControlValueAccessor {
  private cdr = inject(ChangeDetectorRef);

  @Input() label: string = '';
  @Input() description?: string;
  @Input() value: any = null;
  @Input() binary: boolean = true;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() indeterminate: boolean = false;
  @Input() size: CheckboxSize = 'md';
  @Input() variant: CheckboxVariant = 'standard';
  @Input() inputId: string = `oefa-checkbox-${++nextUniqueId}`;
  @Input() name?: string;
  @Input() required: boolean = false;

  @Output() onChange = new EventEmitter<{ checked: boolean; value: any; originalEvent: Event }>();

  model: any = false;
  focused: boolean = false;

  private onModelChange: (val: any) => void = () => {};
  private onModelTouched: () => void = () => {};

  get isChecked(): boolean {
    if (this.binary) {
      return !!this.model;
    }
    if (Array.isArray(this.model)) {
      return this.model.includes(this.value);
    }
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

  onClick(event: Event): void {
    if (this.disabled || this.readonly) {
      return;
    }

    event.preventDefault();
    let newModelValue: any;

    if (this.binary) {
      newModelValue = !this.isChecked;
    } else {
      if (Array.isArray(this.model)) {
        if (this.isChecked) {
          newModelValue = this.model.filter((item) => item !== this.value);
        } else {
          newModelValue = [...this.model, this.value];
        }
      } else {
        newModelValue = this.isChecked ? null : this.value;
      }
    }

    this.model = newModelValue;
    this.onModelChange(newModelValue);
    this.onModelTouched();
    this.onChange.emit({
      checked: this.isChecked,
      value: this.value ?? this.model,
      originalEvent: event
    });
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.onClick(event);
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

