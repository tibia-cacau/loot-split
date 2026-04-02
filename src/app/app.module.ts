import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AdvancedOptionsDialogComponent } from './components/advanced-options-dialog/advanced-options-dialog.component';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { CommonModule } from '@angular/common';
import { HistoryListComponent } from './components/history-list/history-list.component';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgModule } from '@angular/core';
import { PlayerMergeDialogComponent } from './components/player-merge-dialog/player-merge-dialog.component';
import { PlayerMergeFormComponent } from './components/player-merge-form/player-merge-form.component';
import { SessionInputComponent } from './components/session-input/session-input.component';
import { SessionSummaryComponent } from './components/session-summary/session-summary.component';

@NgModule({
	declarations: [
		AppComponent,
		SessionInputComponent,
		HistoryListComponent,
		SessionSummaryComponent,
		AdvancedOptionsDialogComponent,
		PlayerMergeFormComponent,
		PlayerMergeDialogComponent,
	],
	imports: [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		AppRoutingModule,
		MatIconModule,
		MatDialogModule,
		MatFormFieldModule,
		MatInputModule,
		MatCheckboxModule,
		MatButtonModule,
		MatSelectModule,
		MatTooltipModule,
	],
	providers: [],
	bootstrap: [AppComponent],
})
export class AppModule {}
