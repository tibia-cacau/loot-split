import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PlayerMerge } from '../../models/loot-split.types';

export interface PlayerMergeDialogData {
	players: string[];
	playerMerges: PlayerMerge[];
	preselectedSecondary?: string;
}

@Component({
	selector: 'app-player-merge-dialog',
	templateUrl: './player-merge-dialog.component.html',
	styleUrls: ['./player-merge-dialog.component.scss'],
})
export class PlayerMergeDialogComponent {
	players: string[];
	playerMerges: PlayerMerge[];
	preselectedSecondary: string;

	constructor(
		public dialogRef: MatDialogRef<PlayerMergeDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public data: PlayerMergeDialogData,
	) {
		this.players = data.players;
		this.playerMerges = [...data.playerMerges];
		this.preselectedSecondary = data.preselectedSecondary || '';
	}

	onMergesChange(merges: PlayerMerge[]): void {
		this.playerMerges = merges;
	}

	onClose(): void {
		this.dialogRef.close({ playerMerges: this.playerMerges });
	}

	onCancel(): void {
		this.dialogRef.close();
	}
}
