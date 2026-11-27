import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SkeletonVariant = 'text' | 'rect' | 'circle';

@Component({
  selector: 'oefa-skeleton',
  standalone: true,
  imports: [],
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OefaSkeletonComponent {
  readonly variant = input<SkeletonVariant>('text');
  readonly width = input<string | undefined>(undefined);
  readonly height = input<string>('16px');
  readonly count = input<number>(1);

  readonly resolvedWidth = computed(() => {
    const explicitWidth = this.width();
    if (explicitWidth !== undefined && explicitWidth !== '') {
      return explicitWidth;
    }
    return this.variant() === 'circle' ? this.height() : '100%';
  });

  readonly items = computed(() =>
    Array.from({ length: Math.max(1, this.count()) }, (_, i) => i)
  );
}
