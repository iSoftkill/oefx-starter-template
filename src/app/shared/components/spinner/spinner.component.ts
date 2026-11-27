import { ChangeDetectionStrategy, Component, input } from '@angular/core';

let nextSpinnerId = 0;

@Component({
  selector: 'oefa-spinner',
  standalone: true,
  imports: [],
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OefaSpinnerComponent {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly message = input<string>('');
  readonly fullscreen = input<boolean>(false);

  readonly messageId = `oefa-spinner-msg-${++nextSpinnerId}`;
}
