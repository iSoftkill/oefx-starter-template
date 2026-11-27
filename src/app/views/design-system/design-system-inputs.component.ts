import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OefaFormFieldComponent } from '../../shared/components/form-field/form-field.component';
import { OefaDatePickerComponent } from '../../shared/components/date-picker/date-picker.component';
import { OefaDateRangePickerComponent, OefaDateRange } from '../../shared/components/date-range-picker/date-range-picker.component';
import { OefaCollapsibleComponent } from '../../shared/components/collapsible/collapsible.component';
import { OefaCheckboxComponent } from '../../shared/components/checkbox/checkbox.component';
import { OefaRadioComponent } from '../../shared/components/radio/radio.component';
import { OefaPageLayoutComponent } from '../../shared';

@Component({
  selector: 'app-design-system-inputs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    OefaFormFieldComponent,
    OefaDatePickerComponent,
    OefaDateRangePickerComponent,
    OefaCollapsibleComponent,
    OefaCheckboxComponent,
    OefaRadioComponent,
    OefaPageLayoutComponent
  ],
  template: `
  <oefa-page-layout title="Campos de Formulario e Inputs (Átomos)" subtitle="Componentes y campos elementales para formularios institucionales bajo estándar WCAG 2.2." [fit]="false">
    <div class="ds-container">
      <!-- Sección 1: Componente Reutilizable oefa-form-field y oefa-date-picker -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>1. Insumos con &lt;oefa-form-field&gt;, &lt;oefa-date-picker&gt; y &lt;oefa-date-range-picker&gt;</h3>
          <span class="text-muted">Encapsula la estructura accesible de formularios: label, asterisco de requerido, proyección de control y selectores de fecha y rango propios OEFA.</span>
        </div>
        <div class="card-body">
          <div class="form-grid">
            <oefa-form-field label="Número de Orden Institucional" [required]="true" help="Formato oficial SIGED / SEOSC (ej: OS-00019-2026)">
              <input type="text" class="form-input font-mono" placeholder="Ej: OS-00019-2026" />
            </oefa-form-field>

            <oefa-form-field label="Área Solicitante" [required]="true" help="Unidad ejecutora que emite la certificación">
              <select class="form-select">
                <option value="">Seleccione área solicitante...</option>
                <option value="1">Subdirección de Fiscalización Ambiental</option>
                <option value="2">Oficina de Tecnologías de la Información</option>
              </select>
            </oefa-form-field>

            <oefa-date-picker
              label="Fecha de Notificación"
              [required]="true"
              [(ngModel)]="fechaNotificacion"
              placeholder="DD/MM/AAAA" />

            <oefa-form-field label="Monto Contractual (Con Error)" [required]="true" error="El monto total no puede ser inferior al cálculo de entregables (S/ 0.00)">
              <input type="text" class="form-input font-mono" value="0.00" />
            </oefa-form-field>

            <oefa-date-picker
              label="Fecha Límite (Solo Lectura)"
              [disabled]="true"
              [(ngModel)]="fechaLimite"
              placeholder="DD/MM/AAAA" />

            <oefa-date-range-picker
              label="Periodo de Ejecución"
              [required]="true"
              [(ngModel)]="periodoEjecucion"
              placeholder="DD/MM/AAAA — DD/MM/AAAA" />

            <oefa-form-field label="Filtro Rápido en Tabla" help="Variante compacta para toolbars">
              <select class="form-select-sm">
                <option value="ALL">Todos los estados</option>
                <option value="PEN">Pendientes</option>
                <option value="APR">Aprobados</option>
              </select>
            </oefa-form-field>
          </div>
        </div>
      </div>

      <!-- Sección 2: Áreas de Texto, Íconos y Selección -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>2. Áreas de Texto, Búsqueda con Ícono y Selección</h3>
          <span class="text-muted">Campos multilínea, inputs con íconos integrados (.oefa-form-field) y controles nativos con acento OEFA.</span>
        </div>
        <div class="card-body">
          <div class="form-grid">
            <oefa-form-field label="Búsqueda Integrada con Ícono" help="Input con contenedor .oefa-form-field e ícono SVG">
              <div class="oefa-form-field">
                <span class="field-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </span>
                <input type="text" class="field-input" placeholder="Buscar por DNI, RUC o expediente..." />
              </div>
            </oefa-form-field>

            <oefa-form-field label="Credencial / Clave Institucional" help="Con botón de visibilidad WCAG 2.2">
              <div class="oefa-form-field">
                <span class="field-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input [type]="showPassword ? 'text' : 'password'" class="field-input font-mono" value="ContraseñaSegura2026!" />
                <button
                  type="button"
                  class="password-toggle"
                  (click)="showPassword = !showPassword"
                  [attr.aria-label]="showPassword ? 'Ocultar contraseña' : 'Ver contraseña'"
                  [attr.aria-pressed]="showPassword">
                  @if (showPassword) {
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="m9.88 9.88 4.24 4.24m-7.07-1.41A10.94 10.94 0 0 1 12 10c1.78 0 3.44.43 4.95 1.2M21.17 8C18.72 5.56 15.53 4 12 4 5.37 4 1 12 1 12a21.49 21.49 0 0 0 5.05 6.05m4.35 1.54C11.14 19.86 11.57 20 12 20c6.63 0 11-8 11-8a21.75 21.75 0 0 0-3.32-4.5"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  } @else {
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  }
                </button>
              </div>
            </oefa-form-field>
          </div>

          <div class="textarea-wrapper">
            <oefa-form-field label="Descripción del Servicio / Observaciones de Entregable" help="Permite hasta 500 caracteres con auto-ajuste de altura">
              <textarea class="form-textarea" rows="3" placeholder="Detalle los términos de referencia u observaciones registradas..."></textarea>
            </oefa-form-field>
          </div>

          <div class="selection-controls-section">
            <div class="selection-groups-grid">
              <!-- Bloque Checkbox -->
              <div class="selection-group-box">
                <span class="group-heading">Casillas de Verificación (<code>&lt;oefa-checkbox&gt;</code> — Selección múltiple)</span>
                <div class="control-stack">
                  <oefa-checkbox
                    label="Notificación automática por correo"
                    [(ngModel)]="notificarCorreo">
                  </oefa-checkbox>
                  <oefa-checkbox
                    label="Requerir firma digital del informe"
                    [(ngModel)]="firmaDigital">
                  </oefa-checkbox>
                  <oefa-checkbox
                    variant="card"
                    label="Modo Card (Checkbox)"
                    description="Ideal para consentimientos u opciones con texto explicativo."
                    [(ngModel)]="aceptaTerminos">
                  </oefa-checkbox>
                </div>
              </div>

              <!-- Bloque Radio -->
              <div class="selection-group-box">
                <span class="group-heading">Botones de Radio (<code>&lt;oefa-radio&gt;</code> — Selección única)</span>
                <div class="control-stack">
                  <oefa-radio
                    name="ds-radio-std"
                    value="OS"
                    label="Orden de Servicio"
                    [(ngModel)]="tipoOrden">
                  </oefa-radio>
                  <oefa-radio
                    name="ds-radio-std"
                    value="OC"
                    label="Orden de Compra"
                    [(ngModel)]="tipoOrden">
                  </oefa-radio>
                  <oefa-radio
                    variant="card"
                    name="ds-radio-card"
                    value="VIRTUAL"
                    label="Modo Card (Radio)"
                    description="Selección destacada con soporte completo de teclado y ngModel."
                    [(ngModel)]="modalidadEntrega">
                  </oefa-radio>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sección 3: Divulgación Progresiva (<oefa-collapsible>) -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>3. Divulgación Progresiva (&lt;oefa-collapsible&gt; - Molécula)</h3>
          <span class="text-muted">Despliega datos complementarios, variables de inclusión o filtros secundarios sin saturar la pantalla inicial.</span>
        </div>
        <div class="card-body collapsible-body">
          <!-- Ejemplo 1: Variante Dashed con Badge Opcional -->
          <oefa-collapsible
            title="Información de Contacto y Datos Opcionales de Enfoque Diferencial"
            badge="OPCIONAL"
            badgeVariant="neutral"
            variant="dashed">
            <div class="form-grid subgrid">
              <oefa-form-field label="Teléfono Celular" help="Para alertas SMS">
                <input type="tel" class="form-input" placeholder="Ej: 987654321" />
              </oefa-form-field>
              <oefa-form-field label="Correo Electrónico Alternativo">
                <input type="email" class="form-input" placeholder="contacto@ejemplo.com" />
              </oefa-form-field>
            </div>
          </oefa-collapsible>

          <!-- Ejemplo 2: Variante Bordered con Badge de Estado -->
          <oefa-collapsible
            title="Parámetros Avanzados de Auditoría y Fiscalización"
            badge="AVANZADO"
            badgeVariant="info"
            variant="bordered">
            <div class="form-grid subgrid">
              <oefa-form-field label="Código de Expediente SIGED">
                <input type="text" class="form-input font-mono" placeholder="EXP-2026-00341" />
              </oefa-form-field>
              <oefa-form-field label="Nivel de Prioridad de Inspección">
                <select class="form-select">
                  <option>Estándar (Nivel 1)</option>
                  <option>Urgente (Nivel 2)</option>
                  <option>Crítico Ambiental (Nivel 3)</option>
                </select>
              </oefa-form-field>
            </div>
          </oefa-collapsible>
        </div>
      </div>

      <!-- Sección 4: Guía rápida para el programador -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>4. Indicaciones de Implementación para el Programador</h3>
          <span class="text-muted">Todos los controles implementan <code>ControlValueAccessor</code> (compatibles con <code>[(ngModel)]</code> y Reactive Forms <code>formControlName</code>).</span>
        </div>
        <div class="card-body">
          <pre class="code-block" ngNonBindable>&lt;!-- 1. Input / Select dentro de &lt;oefa-form-field&gt; --&gt;
&lt;oefa-form-field label="Área Solicitante" [required]="true" [error]="areaError"&gt;
  &lt;select class="form-select" [(ngModel)]="areaId"&gt;
    &#64;for (area of areas(); track area.id) &#123;
      &lt;option [value]="area.id"&gt;&#123;&#123; area.nombre &#125;&#125;&lt;/option&gt;
    &#125;
  &lt;/select&gt;
&lt;/oefa-form-field&gt;

&lt;!-- 2. Selector de Fecha y Rango de Fechas --&gt;
&lt;oefa-date-picker label="Fecha" [required]="true" [(ngModel)]="fecha" /&gt;
&lt;oefa-date-range-picker label="Periodo" [(ngModel)]="rango" /&gt;

&lt;!-- 3. Checkbox y Radio institucionales (variant="standard | card") --&gt;
&lt;oefa-checkbox label="Aceptar términos" [(ngModel)]="acepta" /&gt;
&lt;oefa-radio name="tipo" value="OS" label="Orden de Servicio" [(ngModel)]="tipo" /&gt;

&lt;!-- 4. Divulgación Progresiva --&gt;
&lt;oefa-collapsible title="Datos Adicionales" badge="OPCIONAL" variant="dashed"&gt;
  ...
&lt;/oefa-collapsible&gt;</pre>
        </div>
      </div>
    </div>
                </oefa-page-layout>
  `,
  styles: [`
    .ds-container { display: flex; flex-direction: column; gap: 24px; }
    .ds-header { display: flex; justify-content: space-between; align-items: flex-start; }
    .subtitle { font-size: 0.875rem; color: var(--oefa-text-secondary); margin-top: 4px; }
    .ds-badge { background-color: var(--oefa-primary-container); color: var(--oefa-primary-root); font-size: 0.75rem; font-weight: 700; padding: 4px 12px; border-radius: var(--oefa-radius-full); }

    .ds-card { background: var(--oefa-surface-card); border: 1px solid var(--oefa-border-color); border-radius: var(--oefa-radius-lg); box-shadow: var(--oefa-shadow-sm); }
    .card-header { padding: 18px 24px; background: var(--oefa-surface-subtle); border-bottom: 1px solid var(--oefa-border-color); border-radius: calc(var(--oefa-radius-lg) - 1px) calc(var(--oefa-radius-lg) - 1px) 0 0; display: flex; flex-direction: column; gap: 2px; }
    .card-header h3 { margin: 0; font-size: 1.125rem; font-weight: 700; color: var(--oefa-text-primary); font-family: var(--oefa-font-display); }
    .card-body { padding: 24px; }

    .form-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
    .subgrid { margin-top: 4px; }
    .textarea-wrapper { margin-top: 20px; }
    .selection-controls-section { margin-top: 20px; }
    .controls-title { display: block; margin-bottom: 8px; }
    .selection-groups-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .selection-group-box { padding: 16px; border: 1px solid var(--oefa-border-color); border-radius: var(--oefa-radius-md); background: var(--oefa-surface-subtle); display: flex; flex-direction: column; gap: 12px; }
    .group-heading { font-size: 0.8125rem; font-weight: 700; color: var(--oefa-text-primary); }
    .control-stack { display: flex; flex-direction: column; gap: 10px; }
    .control-label { display: flex; gap: 8px; align-items: center; cursor: pointer; font-size: 0.875rem; color: var(--oefa-text-primary); }
    .collapsible-body { display: flex; flex-direction: column; gap: 16px; }
    .code-block { background: var(--oefa-surface-subtle); border: 1px solid var(--oefa-border-color); border-radius: var(--oefa-radius-md); padding: 14px 18px; font-family: var(--oefa-font-mono, monospace); font-size: 0.8125rem; color: var(--oefa-text-primary); margin: 0; overflow-x: auto; }
  `]
})
export class DesignSystemInputsComponent {
  fechaNotificacion = '2026-01-08';
  fechaLimite = '2026-03-15';
  periodoEjecucion: OefaDateRange = { start: '2026-01-01', end: '2026-03-31' };
  showPassword = false;
  notificarCorreo = true;
  firmaDigital = false;
  aceptaTerminos = true;
  tipoOrden = 'OS';
  modalidadEntrega = 'VIRTUAL';
}


