import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OefaChipComponent } from '../../shared/components/chip/chip.component';
import { OefaPageLayoutComponent } from '../../shared';

@Component({
  selector: 'app-design-system-chips',
  standalone: true,
  imports: [CommonModule, OefaChipComponent, OefaPageLayoutComponent],
  template: `
  <oefa-page-layout title="Chips y Etiquetas Interactivas (Átomos)" subtitle="Componente institucional &lt;oefa-chip&gt; desacoplado en forma (variant), color semántico (color), prefijo, logos/íconos y filtros accionables." [fit]="false">
    <div class="ds-container">

      <!-- Tarjeta 1: Formas (variant) y Colores Semánticos (color) -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>1. Formas (<code>variant</code>), Colores (<code>color</code>) y Prefijos</h3>
          <span class="text-muted">Arquitectura desacoplada: combina <code>variant="pill | rounded | outlined | filter"</code> con la paleta semántica institucional.</span>
        </div>
        <div class="card-body">
          <div class="chip-spec-list">
            <div class="chip-row">
              <div class="chip-demo">
                <oefa-chip variant="pill" color="info" prefix="[PRY]" label="PRY-2026-001" />
                <oefa-chip variant="pill" color="success" prefix="[MNT]" label="MNT-2026-001" />
              </div>
              <div class="chip-info">
                <strong>&lt;oefa-chip variant="pill" color="info | success" prefix="[PRY] | [MNT]" /&gt;</strong>
                <p>Cápsula redondeada completa (default). Ideal con <code>prefix</code> para proyectos de inversión e intervenciones de mantenimiento.</p>
              </div>
            </div>

            <div class="chip-row">
              <div class="chip-demo">
                <oefa-chip variant="rounded" color="neutral" label="2025-E01-013000" />
                <oefa-chip variant="rounded" color="info" label="Subdirección de Fiscalización" />
                <oefa-chip variant="rounded" color="secondary" label="ENTREGABLE N° 1" />
              </div>
              <div class="chip-info">
                <strong>&lt;oefa-chip variant="rounded" color="neutral | info | secondary" /&gt;</strong>
                <p>Esquinas suaves para expedientes SIGED, unidades orgánicas y hitos o entregables contractuales.</p>
              </div>
            </div>

            <div class="chip-row">
              <div class="chip-demo">
                <oefa-chip variant="outlined" color="primary" label="Primario" />
                <oefa-chip variant="outlined" color="warning" label="Por vencer" />
                <oefa-chip variant="outlined" color="error" label="Crítico" />
                <oefa-chip variant="outlined" color="default" label="Default" />
              </div>
              <div class="chip-info">
                <strong>&lt;oefa-chip variant="outlined" color="primary | warning | error | default" /&gt;</strong>
                <p>Solo contorno con fondo transparente para etiquetas de menor peso visual sobre tarjetas o tablas.</p>
              </div>
            </div>

            <div class="chip-row">
              <div class="chip-demo">
                <oefa-chip size="md" color="primary" label="Mediano (md - 26px)" />
                <oefa-chip size="sm" color="primary" label="Compacto (sm - 22px)" />
              </div>
              <div class="chip-info">
                <strong>&lt;oefa-chip size="md | sm" /&gt;</strong>
                <p>Escala de tamaño estándar (<code>md</code>, default) y compacta (<code>sm</code>) para tablas densas y metadatos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tarjeta 2: Chips de Filtro Rápido Interactivo -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>2. Chips de Filtro Rápido Interactivo (<code>variant="filter"</code>)</h3>
          <span class="text-muted">Con <code>variant="filter"</code> y <code>[active]</code> aplican estilo de selección activo, foco accesible y soporte de teclado (Enter / Espacio).</span>
        </div>
        <div class="card-body">
          <div class="filter-chips-carousel" style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
            <oefa-chip variant="filter" [active]="filtroActivo() === 'todos'" (clicked)="filtroActivo.set('todos')">
              Todos (11)
            </oefa-chip>
            <oefa-chip variant="filter" icon="star" [active]="filtroActivo() === 'destacados'" (clicked)="filtroActivo.set('destacados')">
              Destacados (3)
            </oefa-chip>
            <oefa-chip variant="filter" [active]="filtroActivo() === 'activos'" (clicked)="filtroActivo.set('activos')">
              Activos (9)
            </oefa-chip>
            <oefa-chip variant="filter" logo="powerbi" [active]="filtroActivo() === 'powerbi'" (clicked)="filtroActivo.set('powerbi')">
              Power BI
            </oefa-chip>
            <oefa-chip variant="filter" logo="tableau" [active]="filtroActivo() === 'tableau'" (clicked)="filtroActivo.set('tableau')">
              Tableau
            </oefa-chip>
            <oefa-chip variant="filter" [disabled]="true" label="Deshabilitado" />
          </div>
          <p class="text-muted" style="font-size: 0.8125rem; margin: 0;">
            Filtro seleccionado actualmente: <strong>{{ filtroActivo() }}</strong>
          </p>
        </div>
      </div>

      <!-- Tarjeta 3: Chips con Iconos, Logos y Remoción -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>3. Chips con Icono / Logo y Remoción (<code>[removable]="true"</code>)</h3>
          <span class="text-muted">Admiten <code>icon</code> (de <code>&lt;oefa-icon&gt;</code>), <code>logo</code> (ícono o ruta de imagen) y botón de cierre con <code>(removed)</code>.</span>
        </div>
        <div class="card-body">
          <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
            <oefa-chip icon="star" color="warning" label="Destacado" />
            <oefa-chip logo="looker" color="info" label="Looker Studio" />
            <oefa-chip icon="filter" label="Filtro Aplicado" [removable]="true" (removed)="onRemoverFiltro('Filtro Aplicado')" />
            <oefa-chip label="Área: DEAM" [removable]="true" (removed)="onRemoverFiltro('Área: DEAM')" />
            <oefa-chip size="sm" label="Año 2026" [removable]="true" (removed)="onRemoverFiltro('Año 2026')" />
          </div>
        </div>
      </div>

      <!-- Tarjeta 4: Especificación y API -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>4. Especificación de Uso y API</h3>
          <span class="text-muted">Importación standalone y consumo tipado mediante <code>variant</code>, <code>color</code>, <code>prefix</code>, <code>icon</code>, <code>logo</code>, <code>[active]</code> y <code>[removable]</code>.</span>
        </div>
        <div class="card-body">
          <pre class="code-block">// 1. Importación en componente standalone (.ts)
import &#123; OefaChipComponent &#125; from '../../shared';

&#64;Component(&#123;
  standalone: true,
  imports: [OefaChipComponent]
&#125;)

&lt;!-- 2. Chips de Filtro Rápido (requiere variant="filter" para estado activo) --&gt;
&lt;oefa-chip variant="filter" [active]="filtro === 'todos'" (clicked)="filtrar('todos')"&gt;
  Todos
&lt;/oefa-chip&gt;
&lt;oefa-chip variant="filter" icon="star" [active]="filtro === 'destacados'" (clicked)="filtrar('destacados')"&gt;
  Destacados
&lt;/oefa-chip&gt;

&lt;!-- 3. Chip Removible (Etiqueta de búsqueda activa) --&gt;
&lt;oefa-chip icon="filter" [removable]="true" (removed)="limpiarFiltro()"&gt;
  Filtro: Fiscalización
&lt;/oefa-chip&gt;

&lt;!-- 4. Formas, Colores, Prefijos y Logos --&gt;
&lt;oefa-chip variant="pill" color="info" prefix="[PRY]" label="PRY-2026-001" /&gt;
&lt;oefa-chip variant="rounded" color="neutral" label="2025-E01-013000" /&gt;
&lt;oefa-chip variant="outlined" color="warning" size="sm" label="Por vencer" /&gt;
&lt;oefa-chip logo="powerbi" label="Power BI" /&gt;</pre>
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
    .card-header { padding: 18px 24px; background: var(--oefa-surface-subtle); border-bottom: 1px solid var(--oefa-border-color); }
    .card-header h3 { margin: 0; font-size: 1.125rem; font-weight: 700; color: var(--oefa-text-primary); font-family: var(--oefa-font-display); }
    .card-body { padding: 24px; }

    .chip-spec-list { display: flex; flex-direction: column; gap: 16px; }
    .chip-row { display: grid; grid-template-columns: 280px 1fr; gap: 24px; padding: 16px; border: 1px solid var(--oefa-border-color); border-radius: var(--oefa-radius-md); background: var(--oefa-surface-subtle); align-items: center; }
    @media (max-width: 768px) { .chip-row { grid-template-columns: 1fr; gap: 12px; } }
    .chip-demo { display: flex; gap: 8px; align-items: center; justify-content: flex-start; flex-wrap: wrap; }
    .chip-info { display: flex; flex-direction: column; gap: 4px; }
    .chip-info strong { font-size: 0.875rem; color: var(--oefa-text-primary); font-family: var(--oefa-font-mono, monospace); }
    .chip-info p { font-size: 0.8125rem; color: var(--oefa-text-secondary); margin: 0; }

    .code-block {
      background: var(--oefa-surface-subtle);
      border: 1px solid var(--oefa-border-color);
      border-radius: var(--oefa-radius-md);
      padding: 14px 18px;
      font-family: var(--oefa-font-mono, monospace);
      font-size: 0.8125rem;
      color: var(--oefa-text-primary);
      margin: 0;
      overflow-x: auto;
    }
  `]
})
export class DesignSystemChipsComponent {
  filtroActivo = signal<string>('todos');

  onRemoverFiltro(tag: string): void {
    console.log('Removido:', tag);
  }
}
