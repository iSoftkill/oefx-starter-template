import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OefaPaginationComponent } from '../../shared/components/pagination/pagination.component';
import { OefaStatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { OefaTableComponent, TableColumn, TableDensity } from '../../shared/components/table/table.component';
import { OefaButtonComponent } from '../../shared/components/button/button.component';
import { OefaChipComponent } from '../../shared/components/chip/chip.component';
import { OefaPageLayoutComponent } from '../../shared';

@Component({
  selector: 'app-design-system-tables',
  standalone: true,
  imports: [
    CommonModule,
    OefaPaginationComponent,
    OefaStatusBadgeComponent,
    OefaTableComponent,
    OefaButtonComponent,
    OefaChipComponent,
    OefaPageLayoutComponent
  ],
  template: `
  <oefa-page-layout title="Tablas y Matrices Institucionales (Organismos)" subtitle="Demostración en vivo de los patrones de tablas y matrices de datos institucionales de alta densidad usando <code>&lt;oefa-table&gt;</code>." [fit]="false">
    <div class="ds-container">
      <!-- Tabla 1: Data Table Estándar con Paginador Reutilizable -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>1. Tabla de Datos Estándar (&lt;oefa-table&gt;) + Paginador Reutilizable (&lt;oefa-pagination&gt;)</h3>
          <span class="text-muted">Uso: Bandejas generales por órdenes, listas de usuarios, nodos del árbol y catálogos administrativos.</span>
        </div>
        <div class="card-body" style="padding-bottom: 16px;">
          <ng-template #areaTpl let-val>
            <oefa-chip variant="rounded" color="primary" size="sm" [label]="val" />
          </ng-template>

          <oefa-table
            [columns]="stdColumns"
            [data]="stdData"
            [cellTemplates]="{ area: areaTpl }"
          ></oefa-table>
        </div>

        <!-- Paginador Reutilizable OEFA -->
        <oefa-pagination
          [currentPage]="demoCurrentPage()"
          [pageSize]="demoPageSize()"
          [totalItems]="148"
          [pageSizeOptions]="[10, 25, 50, 100]"
          itemLabel="órdenes encontradas"
          (pageChange)="demoCurrentPage.set($event)"
          (pageSizeChange)="demoPageSize.set($event)" />
      </div>

      <!-- Tabla 2: Matriz Plana Tipo Excel con Celdas Agrupadas -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>2. Matriz Plana Tipo Excel con Celdas Agrupadas (&lt;oefa-table&gt; + rowSpan + density="compact")</h3>
          <span class="text-muted">Uso: Vista detallada de entregables cruzando montos, fechas de vencimiento (LPAG), proyectos y SIGED.</span>
        </div>
        <div class="card-body">
          <ng-template #orderGroupTpl let-row="row">
            <oefa-button variant="text-link" [subtitle]="row.proveedor" actionLabel="Ver Orden ↗">
              {{ row.orden }}
            </oefa-button>
          </ng-template>

          <ng-template #entregableBadgeTpl let-val>
            <oefa-chip variant="rounded" color="neutral" size="sm" [label]="val" />
          </ng-template>

          <ng-template #proyectoTpl let-row="row">
            <oefa-chip
              variant="pill"
              [color]="row.tipoProyecto === 'PRY' ? 'primary' : 'success'"
              size="sm"
              [prefix]="'[' + row.tipoProyecto + ']'"
              [label]="row.proyecto" />
          </ng-template>

          <ng-template #sigedTpl let-val>
            <oefa-chip variant="rounded" color="neutral" size="sm" [label]="val" />
          </ng-template>

          <ng-template #atendidoTpl>
            <oefa-status-badge status="FINALIZADO" label="ATENDIDO"></oefa-status-badge>
          </ng-template>

          <oefa-table
            [columns]="excelColumns"
            [data]="excelData"
            density="compact"
            [bordered]="true"
            [cellTemplates]="{
              orden: orderGroupTpl,
              entregable: entregableBadgeTpl,
              proyecto: proyectoTpl,
              siged: sigedTpl,
              estado: atendidoTpl
            }"
          ></oefa-table>
        </div>
      </div>

      <!-- Tabla 3: Acordeón Desplegable Estilo Gmail -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>3. Tabla con Filas Desplegables (&lt;oefa-table [expandable]="true"&gt;)</h3>
          <span class="text-muted">Uso: Inspección directa de trazabilidad e historial por entregable dentro del detalle de la orden.</span>
        </div>
        <div class="card-body">
          <ng-template #entregableExpandTpl let-val>
            <span class="font-semibold" style="margin-right: 8px;">{{ val }}</span>
            <oefa-chip variant="rounded" color="primary" size="sm" label="Trazabilidad" />
          </ng-template>

          <ng-template #atendidoExpandTpl>
            <oefa-status-badge status="FINALIZADO" label="ATENDIDO"></oefa-status-badge>
          </ng-template>

          <oefa-table
            [columns]="expandableColumns"
            [data]="expandableData"
            [expandable]="true"
            [expandedRowIndices]="[0]"
            [cellTemplates]="{ entregable: entregableExpandTpl, estado: atendidoExpandTpl }"
          >
            <ng-template #expandedRow let-row>
              <div class="history-preview-box">
                <strong>📌 Historial de Trazabilidad Registrado:</strong>
                @for (item of row.historial; track $index) {
                  <p class="history-item">{{ item }}</p>
                }
              </div>
            </ng-template>
          </oefa-table>
        </div>
      </div>

      <!-- Sección 4: Componente Standalone <oefa-table> -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>4. Controles Interactivos de &lt;oefa-table&gt;</h3>
          <span class="text-muted">Ordenamiento tipado, soporte de skeleton loader integrado, modos de densidad, rayado y cuadrícula matriz.</span>
        </div>
        <div class="card-body">
          <div style="display: flex; gap: 10px; margin-bottom: 16px; align-items: center; flex-wrap: wrap;">
            <!-- Controles de Modo -->
            <oefa-button variant="secondary" size="sm" (clicked)="toggleLoadingTable()">
              {{ isTableLoading() ? 'Desactivar Carga' : 'Simular Carga (Skeleton)' }}
            </oefa-button>
            <oefa-button variant="ghost" size="sm" (clicked)="toggleEmptyTable()">
              {{ tableData().length === 0 ? 'Cargar Datos' : 'Vaciar Tabla' }}
            </oefa-button>
            <oefa-button variant="ghost" size="sm" (clicked)="toggleStriped()">
              {{ isStriped() ? 'Quitar Rayado' : 'Activar Rayado' }}
            </oefa-button>
            <oefa-button variant="ghost" size="sm" (clicked)="toggleBordered()">
              {{ isBordered() ? 'Bordes Normales' : 'Modo Cuadrícula Matriz' }}
            </oefa-button>
            <oefa-button variant="ghost" size="sm" (clicked)="cycleDensity()">
              Densidad: <strong>{{ tableDensity() }}</strong>
            </oefa-button>

            @if (selectedTableRow()) {
              <span class="text-muted font-mono" style="font-size: 0.8125rem; margin-left: auto;">
                Fila seleccionada: <strong>{{ selectedTableRow()?.numero }}</strong>
              </span>
            }
          </div>

          <oefa-table
            [columns]="tableColumns"
            [data]="tableData()"
            [loading]="isTableLoading()"
            [density]="tableDensity()"
            [striped]="isStriped()"
            [bordered]="isBordered()"
            [rowClickable]="true"
            (rowClick)="onTableRowClick($event)"
            emptyTitle="Sin órdenes registradas"
            emptyDescription="Actualmente no existen registros para esta consulta."
          ></oefa-table>
        </div>
      </div>

      <!-- Sección 5: Especificación Técnica y Tokens -->
      <div class="card ds-card">
        <div class="card-header">
          <h3>5. Especificación Técnica y Tokens de Tablas</h3>
          <span class="text-muted">Propiedades, directrices WCAG 2.2 AA y variables de diseño estandarizadas.</span>
        </div>
        <div class="card-body">
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; font-size: 0.8125rem;">
                <thead>
                  <tr style="border-bottom: 2px solid var(--oefa-border-color); text-align: left;">
                    <th style="padding: 10px;">Propiedad</th>
                    <th style="padding: 10px;">Tipo / Valores</th>
                    <th style="padding: 10px;">Default</th>
                    <th style="padding: 10px;">Descripción</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[columns]</td>
                    <td style="padding: 10px;"><code>TableColumn[]</code></td>
                    <td style="padding: 10px;"><code>[]</code></td>
                    <td style="padding: 10px;">Definición de columnas (key, header, sortable, align, width, type, formatter, rowSpan).</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[density]</td>
                    <td style="padding: 10px;"><code>'default' | 'compact' | 'comfortable'</code></td>
                    <td style="padding: 10px;"><code>'default'</code></td>
                    <td style="padding: 10px;">Controla el padding de celdas ('compact' ideal para matrices de supervisión).</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[striped]</td>
                    <td style="padding: 10px;"><code>boolean</code></td>
                    <td style="padding: 10px;"><code>false</code></td>
                    <td style="padding: 10px;">Alterna fondo de fila par para lectura descansada en listas densas.</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px;"><code>[bordered]</code></td>
                    <td style="padding: 10px;"><code>boolean</code></td>
                    <td style="padding: 10px;"><code>false</code></td>
                    <td style="padding: 10px;">Añade delimitadores verticales de celda tipo cuadrícula Excel.</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[expandable]</td>
                    <td style="padding: 10px;"><code>boolean</code></td>
                    <td style="padding: 10px;"><code>false</code></td>
                    <td style="padding: 10px;">Habilita filas desplegables usando <code>&lt;ng-template #expandedRow&gt;</code>.</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[cellTemplates]</td>
                    <td style="padding: 10px;"><code>Record&lt;string, TemplateRef&gt;</code></td>
                    <td style="padding: 10px;"><code>{{ '{}' }}</code></td>
                    <td style="padding: 10px;">Renderizado personalizado por columna sin perder estilos globales.</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--oefa-border-color);">
                    <td style="padding: 10px; font-family: var(--oefa-font-mono);">[loading]</td>
                    <td style="padding: 10px;"><code>boolean</code></td>
                    <td style="padding: 10px;"><code>false</code></td>
                    <td style="padding: 10px;">Despliega filas de <code>&lt;oefa-skeleton&gt;</code> para prevenir Cumulative Layout Shift (CLS).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Código de Ejemplo -->
            <div style="background: var(--oefa-surface-subtle); padding: 14px 18px; border-radius: var(--oefa-radius-md); border: 1px solid var(--oefa-border-color);">
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--oefa-text-secondary); text-transform: uppercase;">Ejemplo de Implementación HTML</span>
              <pre style="margin: 8px 0 0; font-family: var(--oefa-font-mono); font-size: 0.8125rem; color: var(--oefa-text-primary); overflow-x: auto;"><code>&lt;oefa-table
  [columns]="columns"
  [data]="ordersList()"
  [loading]="isLoading()"
  density="compact"
  [striped]="true"
  [bordered]="true"
  [rowClickable]="true"
  (rowClick)="verDetalle($event)"
  (sortChange)="ordenar($event)"&gt;
&lt;/oefa-table&gt;</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
          </oefa-page-layout>
  `,
  styleUrl: './design-system-tables.component.scss'
})
export class DesignSystemTablesComponent {
  demoCurrentPage = signal<number>(1);
  demoPageSize = signal<number>(10);

  isTableLoading = signal<boolean>(false);
  isStriped = signal<boolean>(false);
  isBordered = signal<boolean>(false);
  tableDensity = signal<TableDensity>('default');
  selectedTableRow = signal<any | null>(null);

  // Sección 1: Tabla Estándar
  stdColumns: TableColumn[] = [
    { key: 'orden', header: 'N° Orden', width: '140px', type: 'mono' },
    { key: 'proveedor', header: 'Proveedor / Razón Social' },
    { key: 'area', header: 'Área Solicitante' },
    { key: 'fecha', header: 'Fecha Notif.', width: '110px', type: 'date' },
    { key: 'monto', header: 'Monto Total', width: '120px', type: 'currency' },
    { key: 'estado', header: 'Estado', width: '120px', type: 'badge' }
  ];

  stdData = [
    { orden: 'OS-00019-2026', proveedor: 'FERNANDEZ JACOBO ISABEL MERCEDES', area: 'Administrativo', fecha: '08/01/2026', monto: 'S/ 39,000.00', estado: 'FINALIZADO' },
    { orden: 'OS-00023-2026', proveedor: 'BARRETO ENCISO ADA MIRELLA', area: 'Administrativo', fecha: '08/01/2026', monto: 'S/ 39,000.00', estado: 'FINALIZADO' }
  ];

  // Sección 2: Matriz Excel con rowSpan
  excelColumns: TableColumn[] = [
    {
      key: 'orden',
      header: 'N° OS / PROVEEDOR',
      width: '160px',
      rowSpan: (_row, idx) => (idx === 0 ? 2 : 0)
    },
    { key: 'anio', header: 'AÑO', width: '60px', align: 'center', type: 'mono' },
    { key: 'entregable', header: 'N° ENTREGABLE', width: '140px', align: 'center' },
    { key: 'inicio', header: 'INICIO', width: '100px', type: 'date' },
    { key: 'maxDias', header: 'MÁX DÍAS', width: '80px', align: 'center', type: 'mono' },
    { key: 'fin', header: 'FECHA FIN', width: '100px', type: 'date' },
    { key: 'monto', header: 'MONTO', width: '110px', align: 'right', type: 'currency' },
    { key: 'proyecto', header: 'PROYECTO / MANT.', width: '140px' },
    { key: 'siged', header: 'SIGED', width: '130px' },
    { key: 'estado', header: 'ESTADO', width: '110px', type: 'badge' }
  ];

  excelData = [
    {
      orden: 'OS-00023-2026',
      proveedor: 'BARRETO ENCISO',
      anio: '2026',
      entregable: 'ENTREGABLE N° 1',
      inicio: '08/01/2026',
      maxDias: '20',
      fin: '27/01/2026',
      monto: 'S/ 5,850.00',
      tipoProyecto: 'PRY',
      proyecto: 'PRY-2026-001',
      siged: '2025-E01-013000',
      estado: 'FINALIZADO'
    },
    {
      orden: 'OS-00023-2026',
      proveedor: 'BARRETO ENCISO',
      anio: '2026',
      entregable: 'ENTREGABLE N° 2',
      inicio: '08/01/2026',
      maxDias: '50',
      fin: '26/02/2026',
      monto: 'S/ 6,630.00',
      tipoProyecto: 'MNT',
      proyecto: 'MNT-2026-001',
      siged: '2025-E01-024767',
      estado: 'FINALIZADO'
    }
  ];

  // Sección 3: Tabla con filas desplegables
  expandableColumns: TableColumn[] = [
    { key: 'num', header: 'N°', width: '55px', type: 'mono' },
    { key: 'entregable', header: 'N° ENTREGABLE' },
    { key: 'inicio', header: 'Fecha Inicio', type: 'date' },
    { key: 'plazo', header: 'Plazo Otorgado', type: 'mono' },
    { key: 'limite', header: 'Fecha Límite', type: 'date' },
    { key: 'porcentaje', header: 'Porcentaje', type: 'mono' },
    { key: 'monto', header: 'Monto', type: 'currency' },
    { key: 'estado', header: 'Estado', type: 'badge' }
  ];

  expandableData = [
    {
      num: '1',
      entregable: 'ENTREGABLE N° 1',
      inicio: '08/01/2026',
      plazo: '20 Días Cal.',
      limite: '27/01/2026',
      porcentaje: '15%',
      monto: 'S/ 5,850.00',
      estado: 'FINALIZADO',
      historial: [
        '08/01/2026 09:00 AM — Orden notificada a locador mediante notificación electrónica zimbra.',
        '27/01/2026 04:30 PM — Entregable ingresado en SIGED con expediente 2025-E01-013000. Conformidad otorgada.'
      ]
    }
  ];

  // Sección 4: Controles interactivos
  tableColumns: TableColumn[] = [
    { key: 'numero', header: 'N° Orden', sortable: true, width: '150px', type: 'mono' },
    { key: 'proveedor', header: 'Proveedor', sortable: true },
    { key: 'area', header: 'Área Responsable', sortable: true },
    { key: 'fecha', header: 'Fecha Notif.', sortable: true, width: '130px', align: 'center', type: 'date' },
    { key: 'monto', header: 'Monto Total', sortable: true, width: '140px', align: 'right', type: 'currency' },
    { key: 'estado', header: 'Estado', sortable: true, width: '120px', align: 'center', type: 'badge' }
  ];

  sampleData = [
    { numero: 'OS-2026-00045', proveedor: 'ROSALES HUINCHO PABLO ALEJANDRO', area: 'OTI', fecha: '12/01/2026', monto: 'S/ 48,000.00', estado: 'FINALIZADO' },
    { numero: 'OS-2026-00049', proveedor: 'SISTEMAS Y SOLUCIONES TI S.A.C.', area: 'DFAI', fecha: '15/01/2026', monto: 'S/ 120,500.00', estado: 'FINALIZADO' },
    { numero: 'OC-2026-00012', proveedor: 'COMPUTECH PERU E.I.R.L.', area: 'OAJ', fecha: '18/01/2026', monto: 'S/ 24,300.00', estado: 'OBSERVADO' },
    { numero: 'OS-2026-00065', proveedor: 'CONSULTORES AMBIENTALES ASOCIADOS', area: 'DSEM', fecha: '22/01/2026', monto: 'S/ 65,000.00', estado: 'FINALIZADO' }
  ];

  tableData = signal<any[]>(this.sampleData);

  toggleLoadingTable() {
    this.isTableLoading.update(v => !v);
  }

  toggleEmptyTable() {
    if (this.tableData().length === 0) {
      this.tableData.set(this.sampleData);
    } else {
      this.tableData.set([]);
    }
  }

  toggleStriped() {
    this.isStriped.update(v => !v);
  }

  toggleBordered() {
    this.isBordered.update(v => !v);
  }

  cycleDensity() {
    const current = this.tableDensity();
    if (current === 'default') {
      this.tableDensity.set('compact');
    } else if (current === 'compact') {
      this.tableDensity.set('comfortable');
    } else {
      this.tableDensity.set('default');
    }
  }

  onTableRowClick(row: any) {
    this.selectedTableRow.set(row);
  }
}
