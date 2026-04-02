import {
	Component,
	EventEmitter,
	Input,
	OnChanges,
	Output,
} from '@angular/core';

import { PlayerMerge } from '../../models/loot-split.types';

@Component({
	selector: 'app-player-merge-form',
	templateUrl: './player-merge-form.component.html',
	styleUrls: ['./player-merge-form.component.scss'],
})
export class PlayerMergeFormComponent implements OnChanges {
	@Input() players: string[] = [];
	@Input() playerMerges: PlayerMerge[] = [];
	@Input() preselectedSecondary = '';

	@Output() playerMergesChange = new EventEmitter<PlayerMerge[]>();

	newMergeMain = '';
	newMergeSecondary = '';

	ngOnChanges(): void {
		if (this.preselectedSecondary && !this.newMergeSecondary) {
			this.newMergeSecondary = this.preselectedSecondary;
		}
	}

	get availableSecondaries(): string[] {
		const usedSecondaries = new Set(
			this.playerMerges.map((m) => m.secondary),
		);
		return this.players.filter((p) => !usedSecondaries.has(p));
	}

	get availableMains(): string[] {
		return this.players.filter((p) => p !== this.newMergeSecondary);
	}

	addMerge(): void {
		if (!this.newMergeMain || !this.newMergeSecondary) return;
		if (this.newMergeMain === this.newMergeSecondary) return;
		if (
			this.playerMerges.some(
				(m) => m.secondary === this.newMergeSecondary,
			)
		)
			return;

		const updated = [
			...this.playerMerges,
			{ main: this.newMergeMain, secondary: this.newMergeSecondary },
		];
		this.playerMergesChange.emit(updated);
		this.newMergeMain = '';
		this.newMergeSecondary = this.preselectedSecondary || '';
	}

	removeMerge(index: number): void {
		const updated = this.playerMerges.filter((_, i) => i !== index);
		this.playerMergesChange.emit(updated);
	}
}
