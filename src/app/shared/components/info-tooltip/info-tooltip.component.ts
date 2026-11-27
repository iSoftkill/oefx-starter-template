import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  input,
  signal
} from '@angular/core';

let nextTooltipId = 0;

/**
 * Institutional contextual toggletip component (`<oefa-info-tooltip>`).
 * Uses native Popover API (`popover="hint"` with `auto` fallback), `interestfor`,
 * `popovertarget`, and CSS Anchor Positioning with JS fallback for unsupported browsers.
 */
@Component({
  selector: 'oefa-info-tooltip',
  standalone: true,
  imports: [],
  templateUrl: './info-tooltip.component.html',
  styleUrls: ['./info-tooltip.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OefaInfoTooltipComponent implements OnDestroy {
  readonly text = input<string>('');
  readonly position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  readonly size = input<'sm' | 'md'>('sm');
  readonly ariaLabel = input<string>('Más información');

  readonly tooltipId = `oefa-info-tooltip-${++nextTooltipId}`;
  readonly isOpen = signal(false);
  readonly popoverMode: 'hint' | 'auto' = detectPopoverHintSupport() ? 'hint' : 'auto';

  @ViewChild('triggerRef', { static: true }) triggerEl!: ElementRef<HTMLButtonElement>;
  @ViewChild('tooltipRef', { static: true }) tooltipEl!: ElementRef<HTMLElement>;

  private readonly supportsInterestFor = detectInterestForSupport();
  private readonly supportsNativeAnchor = detectAnchorPositioningSupport();

  private showTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private hideTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private boundRepositionHandler: (() => void) | null = null;

  onTriggerMouseEnter(): void {
    if (this.supportsInterestFor) return;
    this.clearHideTimeout();
    this.scheduleShow(120);
  }

  onTriggerMouseLeave(): void {
    if (this.supportsInterestFor) return;
    this.clearShowTimeout();
    this.scheduleHide(140);
  }

  onTooltipMouseEnter(): void {
    if (this.supportsInterestFor) return;
    this.clearHideTimeout();
  }

  onTooltipMouseLeave(): void {
    if (this.supportsInterestFor) return;
    this.scheduleHide(120);
  }

  onTriggerFocusIn(): void {
    if (this.supportsInterestFor) return;
    this.clearHideTimeout();
    this.openPopover();
  }

  onTriggerFocusOut(event: FocusEvent): void {
    if (this.supportsInterestFor) return;
    const related = event.relatedTarget as Node | null;
    if (related && this.tooltipEl?.nativeElement.contains(related)) {
      return;
    }
    this.clearShowTimeout();
    this.closePopover();
  }

  onPopoverToggle(event: Event): void {
    const toggleEvent = event as ToggleEvent;
    const open = toggleEvent.newState === 'open';
    this.isOpen.set(open);

    if (open) {
      if (!this.supportsNativeAnchor) {
        this.updatePosition();
        this.attachViewportListeners();
      }
    } else {
      this.detachViewportListeners();
    }
  }

  private scheduleShow(delayMs: number): void {
    this.clearShowTimeout();
    this.showTimeoutId = setTimeout(() => {
      this.openPopover();
    }, delayMs);
  }

  private scheduleHide(delayMs: number): void {
    this.clearHideTimeout();
    this.hideTimeoutId = setTimeout(() => {
      this.closePopover();
    }, delayMs);
  }

  private openPopover(): void {
    const el = this.tooltipEl?.nativeElement;
    if (!el || !this.hasContent() || this.isOpen()) return;

    if (typeof el.showPopover === 'function') {
      try {
        el.showPopover();
      } catch {
        // Ignore if element is disconnected or popover state transition is invalid
      }
    }
  }

  private closePopover(): void {
    const el = this.tooltipEl?.nativeElement;
    if (!el || !this.isOpen()) return;

    if (typeof el.hidePopover === 'function') {
      try {
        el.hidePopover();
      } catch {
        // Ignore if already closed or disconnected
      }
    }
  }

  private hasContent(): boolean {
    if (this.text().trim().length > 0) return true;
    const textNode = this.tooltipEl?.nativeElement.querySelector('.floating-tooltip-text');
    return Boolean(textNode?.textContent?.trim().length);
  }

  private attachViewportListeners(): void {
    if (typeof window === 'undefined' || this.boundRepositionHandler) return;
    this.boundRepositionHandler = () => {
      if (this.isOpen()) {
        this.updatePosition();
      }
    };
    window.addEventListener('scroll', this.boundRepositionHandler, { capture: true, passive: true });
    window.addEventListener('resize', this.boundRepositionHandler, { passive: true });
  }

  private detachViewportListeners(): void {
    if (typeof window === 'undefined' || !this.boundRepositionHandler) return;
    window.removeEventListener('scroll', this.boundRepositionHandler, { capture: true });
    window.removeEventListener('resize', this.boundRepositionHandler);
    this.boundRepositionHandler = null;
  }

  /**
   * Fallback positioning for browsers without CSS Anchor Positioning + `container-type: anchored`.
   */
  private updatePosition(): void {
    const trigger = this.triggerEl?.nativeElement;
    const tooltip = this.tooltipEl?.nativeElement;
    if (!trigger || !tooltip || typeof window === 'undefined') return;

    tooltip.style.inset = 'auto';
    tooltip.style.margin = '0';

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    const vWidth = window.innerWidth;
    const vHeight = window.innerHeight;
    const gap = 8;
    const padding = 8;

    let placement = this.position();

    const spaceTop = triggerRect.top;
    const spaceBottom = vHeight - triggerRect.bottom;
    const spaceLeft = triggerRect.left;
    const spaceRight = vWidth - triggerRect.right;

    if (placement === 'top' && spaceTop < tooltipRect.height + gap + padding && spaceBottom >= tooltipRect.height + gap + padding) {
      placement = 'bottom';
    } else if (placement === 'bottom' && spaceBottom < tooltipRect.height + gap + padding && spaceTop >= tooltipRect.height + gap + padding) {
      placement = 'top';
    } else if (placement === 'left' && spaceLeft < tooltipRect.width + gap + padding && spaceRight >= tooltipRect.width + gap + padding) {
      placement = 'right';
    } else if (placement === 'right' && spaceRight < tooltipRect.width + gap + padding && spaceLeft >= tooltipRect.width + gap + padding) {
      placement = 'left';
    }

    let top = 0;
    let left = 0;
    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const triggerCenterY = triggerRect.top + triggerRect.height / 2;

    const arrowEl = tooltip.querySelector('.floating-tooltip-arrow') as HTMLElement | null;

    if (placement === 'top') {
      top = triggerRect.top - tooltipRect.height - gap;
      left = triggerCenterX - tooltipRect.width / 2;
    } else if (placement === 'bottom') {
      top = triggerRect.bottom + gap;
      left = triggerCenterX - tooltipRect.width / 2;
    } else if (placement === 'left') {
      left = triggerRect.left - tooltipRect.width - gap;
      top = triggerCenterY - tooltipRect.height / 2;
    } else {
      left = triggerRect.right + gap;
      top = triggerCenterY - tooltipRect.height / 2;
    }

    if (placement === 'top' || placement === 'bottom') {
      const minLeft = padding;
      const maxLeft = Math.max(padding, vWidth - tooltipRect.width - padding);
      const clampedLeft = Math.max(minLeft, Math.min(left, maxLeft));

      const arrowLeft = Math.max(10, Math.min(triggerCenterX - clampedLeft, tooltipRect.width - 10));
      if (arrowEl) {
        arrowEl.style.left = `${arrowLeft}px`;
        arrowEl.style.top = '';
      }
      left = clampedLeft;
    } else {
      const minTop = padding;
      const maxTop = Math.max(padding, vHeight - tooltipRect.height - padding);
      const clampedTop = Math.max(minTop, Math.min(top, maxTop));

      const arrowTop = Math.max(10, Math.min(triggerCenterY - clampedTop, tooltipRect.height - 10));
      if (arrowEl) {
        arrowEl.style.top = `${arrowTop}px`;
        arrowEl.style.left = '';
      }
      top = clampedTop;
    }

    tooltip.setAttribute('data-placement', placement);
    tooltip.style.top = `${Math.round(top)}px`;
    tooltip.style.left = `${Math.round(left)}px`;
  }

  private clearShowTimeout(): void {
    if (this.showTimeoutId !== null) {
      clearTimeout(this.showTimeoutId);
      this.showTimeoutId = null;
    }
  }

  private clearHideTimeout(): void {
    if (this.hideTimeoutId !== null) {
      clearTimeout(this.hideTimeoutId);
      this.hideTimeoutId = null;
    }
  }

  ngOnDestroy(): void {
    this.clearShowTimeout();
    this.clearHideTimeout();
    this.detachViewportListeners();
  }
}

function detectInterestForSupport(): boolean {
  return typeof HTMLButtonElement !== 'undefined' && 'interestForElement' in HTMLButtonElement.prototype;
}

function detectPopoverHintSupport(): boolean {
  if (typeof document === 'undefined') return false;
  const probe = document.createElement('div');
  if (!('popover' in probe)) return false;
  probe.popover = 'hint';
  return probe.popover === 'hint';
}

function detectAnchorPositioningSupport(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('position-area: block-start') &&
    CSS.supports('container-type: anchored')
  );
}
