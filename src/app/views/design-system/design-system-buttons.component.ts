import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OefaButtonComponent } from '../../shared/components/button/button.component';
import { OefaIconButtonComponent } from '../../shared/components/icon-button/icon-button.component';
import { OefaIconComponent } from '../../shared/components/icon/icon.component';
import { OefaPageLayoutComponent } from '../../shared/components/page-layout/page-layout.component';

@Component({
  selector: 'app-design-system-buttons',
  standalone: true,
  imports: [CommonModule, OefaButtonComponent, OefaIconButtonComponent, OefaIconComponent, OefaPageLayoutComponent],
  template: `
  <oefa-page-layout title="Botones y Acciones de Interfaz (Átomos)" subtitle="Componentes &lt;oefa-button&gt; y &lt;oefa-icon-button&gt; basados estrictamente en tokens de diseño OEFA y accesibilidad WCAG 2.2 AA." [fit]="false">
    <div class="ds-container">
      <!-- Sección 1: Variantes de Botón -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>1. Variantes de Acción (&lt;oefa-button variant="..."&gt;)</h3>
          <span class="text-muted">Cinco variantes semánticas según la jerarquía visual de la acción en la interfaz.</span>
        </div>
        <div class="card-body">
          <div class="button-spec-table">
            <div class="spec-row">
              <div class="demo-col">
                <oefa-button variant="primary" icon="plus">
                  Guardar Cambios
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="primary" icon="plus"&gt;</span>
                <strong>Botón Primario Institucional</strong>
                <p>Acción principal de mayor jerarquía (Guardar, Registrar, Confirmar). Token: <code>var(--oefa-primary-root)</code>.</p>
              </div>
            </div>

            <div class="spec-row">
              <div class="demo-col">
                <oefa-button variant="secondary">
                  Cancelar Operación
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="secondary"&gt;</span>
                <strong>Botón Secundario / Neutro</strong>
                <p>Acciones secundarias o de retorno con borde sutil. Token: <code>var(--oefa-border-color)</code> y <code>var(--oefa-surface-card)</code>.</p>
              </div>
            </div>

            <div class="spec-row">
              <div class="demo-col">
                <oefa-button variant="excel" icon="download">
                  Exportar a Excel
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="excel" icon="download"&gt;</span>
                <strong>Botón Especial Excel</strong>
                <p>Estilo verde especializado para descargas de reportes y matrices tabulares (.xlsx / .csv).</p>
              </div>
            </div>

            <div class="spec-row">
              <div class="demo-col">
                <oefa-button variant="danger" icon="trash">
                  Eliminar Orden
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="danger" icon="trash"&gt;</span>
                <strong>Botón Peligro / Destructivo</strong>
                <p>Para operaciones críticas e irreversibles (anular, eliminar, desestimar). Token: <code>var(--oefa-danger-root)</code>.</p>
              </div>
            </div>

            <div class="spec-row">
              <div class="demo-col">
                <oefa-button variant="ghost" icon="arrow-left">
                  Volver al Listado
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="ghost" icon="arrow-left"&gt;</span>
                <strong>Botón Ghost / Sin Borde</strong>
                <p>Botón plano de baja densidad visual para enlaces de navegación secundaria.</p>
              </div>
            </div>

            <div class="spec-row">
              <div class="demo-col" style="flex-direction: column; align-items: flex-start; gap: 8px;">
                <oefa-button variant="text-link">
                  Ver Detalle
                </oefa-button>
                <oefa-button variant="text-link" icon="eye">
                  Previsualizar (ícono izq.)
                </oefa-button>
                <oefa-button variant="text-link" icon="arrow-right" iconPosition="right">
                  Ir al Registro (ícono der.)
                </oefa-button>
                <oefa-button
                  variant="text-link"
                  subtitle="RAZÓN SOCIAL / ENTIDAD"
                  actionLabel="Ver Registro ↗">
                  REG-2026-00023
                </oefa-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-button variant="text-link" [icon]="..." [iconPosition]="'left'|'right'"&gt;</span>
                <strong>Botón Text-Link (Sin ícono, con &lt;oefa-icon&gt; izq./der. o Enriquecido)</strong>
                <p>Sin ícono por defecto. Si se pasa <code>icon</code> (usa <code>&lt;oefa-icon&gt;</code>), <code>iconPosition</code> es <code>'left'</code> por defecto y soporta <code>'right'</code>. Con <code>subtitle</code> y <code>actionLabel</code> adopta formato de tarjeta compacta.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sección 2: Tamaños y Posición de Ícono -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>2. Escala de Tamaños (&lt;oefa-button size="sm|md|lg"&gt;)</h3>
          <span class="text-muted">El ícono declarado con <code>icon="..."</code> ajusta su tamaño automáticamente (<code>xs</code>, <code>sm</code>, <code>md</code>) y soporta <code>iconPosition="left|right"</code>.</span>
        </div>
        <div class="card-body">
          <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
            <oefa-button variant="primary" size="sm" icon="search">Pequeño (sm)</oefa-button>
            <oefa-button variant="primary" size="md" icon="search">Mediano (md, default)</oefa-button>
            <oefa-button variant="primary" size="lg" icon="arrow-right" iconPosition="right">Grande (lg, icon right)</oefa-button>
          </div>
        </div>
      </div>

      <!-- Sección 3: Estados Interactivos -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>3. Estados Interactivos (Loading y Disabled)</h3>
          <span class="text-muted">Con <code>[loading]="true"</code> el botón se deshabilita y reemplaza el <code>icon</code> por un spinner automáticamente.</span>
        </div>
        <div class="card-body">
          <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
            <oefa-button variant="primary" icon="check" [loading]="true">Guardando...</oefa-button>
            <oefa-button variant="secondary" [disabled]="true">Acción Deshabilitada</oefa-button>
            <oefa-button variant="danger" [disabled]="true">Eliminar Bloqueado</oefa-button>
          </div>
        </div>
      </div>

      <!-- Sección 4: Botones de Ícono Puro -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>4. Botones de Ícono Puro (&lt;oefa-icon-button variant="..."&gt;)</h3>
          <span class="text-muted">Botones cuadrados accesibles para micro-acciones, menús contextuales y cierre de modales.</span>
        </div>
        <div class="card-body">
          <div class="button-spec-table">
            <div class="spec-row">
              <div class="demo-col" style="gap: 12px; flex-wrap: wrap;">
                <oefa-icon-button variant="close" size="sm" title="Cerrar modal"></oefa-icon-button>
                <oefa-icon-button variant="kebab" size="md" title="Más opciones"></oefa-icon-button>
                <oefa-icon-button variant="default" size="md" title="Buscar" ariaLabel="Buscar">
                  <oefa-icon name="search" size="md" />
                </oefa-icon-button>
                <oefa-icon-button variant="ghost" size="lg" title="Copiar" ariaLabel="Copiar">
                  <oefa-icon name="copy" size="lg" />
                </oefa-icon-button>
                <oefa-icon-button variant="default" size="md" [disabled]="true" title="Deshabilitado">
                  <oefa-icon name="edit" size="md" />
                </oefa-icon-button>
              </div>
              <div class="info-col">
                <span class="class-code">&lt;oefa-icon-button variant="close|kebab|default|ghost" size="sm|md|lg"&gt;</span>
                <strong>Botones de Ícono Accesibles</strong>
                <p><code>close</code> y <code>kebab</code> renderizan su <code>&lt;oefa-icon&gt;</code> automáticamente; <code>default</code> y <code>ghost</code> proyectan un <code>&lt;oefa-icon&gt;</code> interno. Usan <code>ariaLabel</code> (o <code>title</code> como respaldo) para <code>aria-label</code> y emiten <code>(clicked)</code>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sección 5: Guía Rápida de Implementación -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>5. Cómo Implementarlos en tu Componente</h3>
          <span class="text-muted">Importación standalone, eventos, formularios y navegación integrada.</span>
        </div>
        <div class="card-body">
          <div class="code-examples-grid">
            <div class="code-col">
              <strong>1. Importación Standalone (.ts)</strong>
              <pre class="code-block">import &#123;
  OefaButtonComponent,
  OefaIconButtonComponent,
  OefaIconComponent
&#125; from '../../shared';

&#64;Component(&#123;
  standalone: true,
  imports: [
    OefaButtonComponent,
    OefaIconButtonComponent,
    OefaIconComponent
  ]
&#125;)</pre>
            </div>

            <div class="code-col">
              <strong>2. Eventos, Submit y RouterLink (.html)</strong>
              <pre class="code-block">&lt;!-- Acción con evento (clicked) --&gt;
&lt;oefa-button variant="primary" icon="plus" (clicked)="crear()"&gt;
  Nuevo Registro
&lt;/oefa-button&gt;

&lt;!-- Submit de formulario con loading --&gt;
&lt;oefa-button type="submit" [loading]="guardando()"&gt;
  Guardar
&lt;/oefa-button&gt;

&lt;!-- Navegación integrada --&gt;
&lt;oefa-button variant="ghost" icon="search"
  routerLink="/catalogo" [queryParams]="&#123; tab: 'all' &#125;"&gt;
  Explorar
&lt;/oefa-button&gt;</pre>
            </div>

            <div class="code-col">
              <strong>3. Botón de Ícono Puro (.html)</strong>
              <pre class="code-block">&lt;!-- Con ícono automático (close / kebab) --&gt;
&lt;oefa-icon-button variant="close" size="sm"
  title="Cerrar panel" (clicked)="cerrar()" /&gt;

&lt;!-- Con &lt;oefa-icon&gt; proyectado --&gt;
&lt;oefa-icon-button variant="ghost" size="md"
  title="Copiar" ariaLabel="Copiar código" (clicked)="copiar()"&gt;
  &lt;oefa-icon name="copy" size="md" /&gt;
&lt;/oefa-icon-button&gt;</pre>
            </div>
          </div>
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

    .ds-card { background: var(--oefa-surface-card); border: 1px solid var(--oefa-border-color); border-radius: var(--oefa-radius-lg); box-shadow: var(--oefa-shadow-sm); overflow: hidden; }
    .card-header { padding: 18px 24px; background: var(--oefa-surface-subtle); border-bottom: 1px solid var(--oefa-border-color); display: flex; flex-direction: column; gap: 2px; }
    .card-header h3 { margin: 0; font-size: 1.125rem; font-weight: 700; color: var(--oefa-text-primary); font-family: var(--oefa-font-display); }
    .card-body { padding: 24px; }

    .button-spec-table { display: flex; flex-direction: column; gap: 16px; }
    .spec-row { display: flex; align-items: center; gap: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--oefa-border-color); }
    .spec-row:last-child { border-bottom: none; padding-bottom: 0; }
    .demo-col { min-width: 200px; display: flex; align-items: center; }
    .info-col { flex: 1; display: flex; flex-direction: column; gap: 4px; }
    .class-code { font-family: var(--oefa-font-mono, monospace); font-size: 0.8125rem; color: var(--oefa-primary-root); font-weight: 700; }
    .info-col strong { font-size: 0.9375rem; color: var(--oefa-text-primary); }
    .info-col p { margin: 0; font-size: 0.8125rem; color: var(--oefa-text-secondary); line-height: 1.4; }

    .code-examples-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .code-col strong { display: block; font-size: 0.8125rem; margin-bottom: 6px; color: var(--oefa-text-primary); }
    .code-block { background: var(--oefa-surface-app); color: var(--oefa-text-primary); border: 1px solid var(--oefa-border-color); padding: 12px 14px; border-radius: 8px; font-family: var(--oefa-font-mono, monospace); font-size: 0.75rem; line-height: 1.45; overflow-x: auto; margin: 0; }
  `]
})
export class DesignSystemButtonsComponent { }
