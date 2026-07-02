import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AgGridAngular } from 'ag-grid-angular'; // Angular Data Grid Component
import type { ColDef, GridApi } from 'ag-grid-community'; // Column Definition Type Interface
import { TodoService } from '../shared/services/todo-service';

@Component({
  selector: 'app-todolist',
  imports: [MatToolbarModule, AgGridAngular],
  templateUrl: './todolist.html',
  styleUrls: ['./todolist.css'],
  standalone: true,
})
export class Todolist implements OnInit {
  gridApi!: GridApi;
  rowData: any[] = []; // Initialize rowData as an empty array
  constructor(private readonly todoService: TodoService) {}

  ngOnInit() {
    this.todoService.getTodos().subscribe((data) => {
      this.rowData = data as any[]; // Assign the fetched data to rowData
      if (this.gridApi) {
        this.gridApi.setGridOption('rowData', this.rowData);
      }
    });
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
  }

  // Column Definitions: Defines the columns to be displayed.
  colDefs: ColDef[] = [{ field: 'id' }, { field: 'title' }, { field: 'completed' }];
}
