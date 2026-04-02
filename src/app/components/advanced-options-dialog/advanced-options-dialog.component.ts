import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ExtraExpenses, PlayerMerge } from '../../models/loot-split.types';

export interface AdvancedOptionsDialogData {
	players: string[];
	extraExpenses: ExtraExpenses;
	removedPlayers: Set<string>;
	playerMerges: PlayerMerge[];
}

@Component({
	selector: 'app-advanced-options-dialog',
	templateUrl: './advanced-options-dialog.component.html',
	styleUrls: ['./advanced-options-dialog.component.scss'],
})
export class AdvancedOptionsDialogComponent {
	players: string[];
	extraExpenses: ExtraExpenses;
	removedPlayers: Set<string>;
	playerMerges: PlayerMerge[];

	constructor(
		public dialogRef: MatDialogRef<AdvancedOptionsDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public data: AdvancedOptionsDialogData,
	) {
		this.players = [...data.players];
		this.extraExpenses = { ...data.extraExpenses };
		this.removedPlayers = new Set(data.removedPlayers);
		this.playerMerges = [...(data.playerMerges || [])];
	}

	setExtraExpense(playerName: string, value: number): void {
		this.extraExpenses[playerName] = value;
	}

	toggleRemovedPlayer(playerName: string): void {
		if (this.removedPlayers.has(playerName)) {
			this.removedPlayers.delete(playerName);
		} else {
			this.removedPlayers.add(playerName);
		}
	}

	isPlayerRemoved(playerName: string): boolean {
		return this.removedPlayers.has(playerName);
	}

	onMergesChange(merges: PlayerMerge[]): void {
		this.playerMerges = merges;
	}

	onClose(): void {
		this.dialogRef.close({
			extraExpenses: this.extraExpenses,
			removedPlayers: this.removedPlayers,
			playerMerges: this.playerMerges,
		});
	}

	onCancel(): void {
		this.dialogRef.close();
	}
}
