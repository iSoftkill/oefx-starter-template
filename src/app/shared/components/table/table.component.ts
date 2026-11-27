import {
  Component,
  ContentChild,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  TemplateRef,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { OefaSkeletonComponent } from '../skeleton/skeleton.component';
import { OefaEmptyStateComponent } from '../empty-state/empty-state.component';
import { OefaStatusBadgeComponent } from '../status-badge/status-badge.component';

export interface TableColumn<T = any> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  type?: 'text' | 'badge' | 'mono' | 'currency' | 'date';
  formatter?: (value: any, row: T) => string;
  rowSpan?: (row: T, index: number, data: T[]) => number;
  cellClass?: string;
}

export type SortDirection = 'asc' | 'desc' | null;
export type TableDensity = 'default' | 'compact' | 'comfortable';

/**
 * Componente Organismo para Tablas de Datos Institucionales del OEFA.
 * Soporta ordenamiento por columnas, loading skeleton, estados vacíos,
 * densidades adaptables (incluyendo modo matriz compacto), rayado (striped),
 * bordes de cuadrícula (bordered), celdas agrupadas (rowSpan), plantillas de celda
 * y filas desplegables (expandable).
 */
@Component({
  selector: 'oefa-table',
  standalone: true,
  imports: [CommonModule, OefaSkeletonComponent, OefaEmptyStateComponent, OefaStatusBadgeComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class OefaTableComponent implements OnChanges {
  @Input({ required: true }) columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() loading: boolean = false;
  @Input() emptyTitle: string = 'Sin registros disponibles';
  @Input() emptyDescription: string = 'No se encontraron elementos para mostrar.';
  @Input() rowClickable: boolean = false;
  @Input() skeletonRows: number = 4;
  @Input() density: TableDensity = 'default';
  @Input() striped: boolean = false;
  @Input() bordered: boolean = false;
  @Input() stickyHeader: boolean = false;
  @Input() expandable: boolean = false;
  @Input() expandedRowIndices: number[] = [];
  @Input() cellTemplates: Record<string, TemplateRef<any>> = {};

  @ContentChild('expandedRow') expandedRowTemplate?: TemplateRef<{ $implicit: any; index: number }>;

  @Output() rowClick = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<{ key: string; direction: 'asc' | 'desc' }>();

  sortColumn = signal<string | null>(null);
  sortDirection = signal<SortDirection>(null);
  expandedRows = signal<Set<number>>(new Set());

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['expandedRowIndices']) {
      this.expandedRows.set(new Set(this.expandedRowIndices));
    }
  }

  onHeaderClick(col: TableColumn) {
    if (!col.sortable) return;

    let newDir: 'asc' | 'desc' = 'asc';
    if (this.sortColumn() === col.key) {
      newDir = this.sortDirection() === 'asc' ? 'desc' : 'asc';
    }

    this.sortColumn.set(col.key);
    this.sortDirection.set(newDir);
    this.sortChange.emit({ key: col.key, direction: newDir });
  }

  onRowClick(row: any, index: number) {
    if (this.expandable) {
      this.toggleExpand(index);
    }
    if (this.rowClickable) {
      this.rowClick.emit(row);
    }
  }

  toggleExpand(index: number, event?: Event): void {
    event?.stopPropagation();
    this.expandedRows.update((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  isExpanded(index: number): boolean {
    return this.expandedRows().has(index);
  }

  getRowSpan(col: TableColumn, row: any, index: number): number {
    return col.rowSpan ? col.rowSpan(row, index, this.data) : 1;
  }

  get totalColumns(): number {
    return this.columns.length + (this.expandable ? 1 : 0);
  }

  get dummySkeletonRows(): number[] {
    return Array.from({ length: this.skeletonRows });
  }
}

// Alias de retrocompatibilidad
export { OefaTableComponent as TableComponent };
