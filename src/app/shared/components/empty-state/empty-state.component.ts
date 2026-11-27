import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OefaButtonComponent, ButtonVariant } from '../button/button.component';

export type OefaEmptyStateVariante = 'neutral' | 'error' | 'advertencia' | 'warning' | 'info';
export type OefaEmptyStateIcono = 'search' | 'inbox' | 'folder' | 'alert' | 'database' | 'wifi-off';

@Component({
  selector: 'oefa-empty-state',
  standalone: true,
  imports: [CommonModule, OefaButtonComponent],
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss']
})
export class OefaEmptyStateComponent {
  // ── Variante Visual / Estado ──
  @Input() variante: OefaEmptyStateVariante = 'neutral';
  @Input() set variant(val: OefaEmptyStateVariante) { this.variante = val; }

  // ── Textos ──
  @Input() titulo: string = '';
  @Input() set title(val: string) { this.titulo = val; }

  @Input() descripcion: string = '';
  @Input() set description(val: string) { this.descripcion = val; }

  // ── Iconografía ──
  @Input() icono?: OefaEmptyStateIcono;
  @Input() set icon(val: OefaEmptyStateIcono | undefined) { this.icono = val; }

  // ── Botón de Acción ──
  @Input() textoAccion?: string;
  @Input() set actionText(val: string | undefined) { this.textoAccion = val; }

  @Input() varianteBoton?: ButtonVariant;

  // ── Formato ──
  @Input() compacto: boolean = false;
  @Input() set compact(val: boolean) { this.compacto = val; }

  // ── Eventos de Salida ──
  @Output() accion = new EventEmitter<void>();
  @Output() actionClick = new EventEmitter<void>();

  get iconoEfectivo(): OefaEmptyStateIcono {
    if (this.icono) return this.icono;
    if (this.variante === 'error') return 'database';
    if (this.variante === 'advertencia' || this.variante === 'warning') return 'alert';
    return 'search';
  }

  get varianteBotonEfectiva(): ButtonVariant {
    if (this.varianteBoton) return this.varianteBoton;
    if (this.variante === 'error') return 'danger';
    return 'primary';
  }

  onAccion(): void {
    this.accion.emit();
    this.actionClick.emit();
  }
}
