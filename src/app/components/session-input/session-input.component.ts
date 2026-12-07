import {
	AdvancedOptionsDialogComponent,
	AdvancedOptionsDialogData,
} from '../advanced-options-dialog/advanced-options-dialog.component';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ExtraExpenses, PlayerMerge } from '../../models/loot-split.types';

import { LootSplitService } from '../../services/loot-split.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
	selector: 'app-session-input',
	templateUrl: './session-input.component.html',
	styleUrls: ['./session-input.component.scss'],
})
export class SessionInputComponent {
	@Input() rawSession = '';
	@Input() isInvalid = false;
	@Input() players: string[] = [];
	@Input() extraExpenses: ExtraExpenses = {};
	@Input() removedPlayers: Set<string> = new Set();
	@Input() playerMerges: PlayerMerge[] = [];

	@Output() sessionChange = new EventEmitter<string>();
	@Output() extraExpensesChange = new EventEmitter<ExtraExpenses>();
	@Output() removedPlayersChange = new EventEmitter<Set<string>>();
	@Output() playerMergesChange = new EventEmitter<PlayerMerge[]>();

	isFirstClick = true;

	constructor(
		public lootSplitService: LootSplitService,
		private dialog: MatDialog,
	) {}

	get hasPlayers(): boolean {
		return this.players.length > 0;
	}

	onSessionChange(event: Event) {
		const target = event.target as HTMLTextAreaElement;
		this.sessionChange.emit(target.value.trim());
	}

	onTextareaClick() {
		if (this.isFirstClick) {
			this.isFirstClick = false;
			this.sessionChange.emit('');
		}
	}

	openAdvancedOptions(): void {
		const dialogRef = this.dialog.open(AdvancedOptionsDialogComponent, {
			width: '600px',
			data: {
				players: this.players,
				extraExpenses: this.extraExpenses,
				removedPlayers: this.removedPlayers,
				playerMerges: this.playerMerges,
			} as AdvancedOptionsDialogData,
		});

		dialogRef.afterClosed().subscribe((result) => {
			if (result) {
				this.extraExpensesChange.emit(result.extraExpenses);
				this.removedPlayersChange.emit(result.removedPlayers);
				this.playerMergesChange.emit(result.playerMerges);
			}
		});
	}
}
