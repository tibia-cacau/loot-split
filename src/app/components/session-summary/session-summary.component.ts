import { Component, EventEmitter, Input, Output } from '@angular/core';

import { HuntData } from '../../models/loot-split.types';

@Component({
	selector: 'app-session-summary',
	templateUrl: './session-summary.component.html',
	styleUrls: ['./session-summary.component.scss'],
})
export class SessionSummaryComponent {
	@Input() huntData: HuntData = {};
	@Input() splittedBalance = 0;
	@Input() isWaste = false;
	@Input() activeTab = 0;
	@Input() selectedHistory: any = null;
	@Input() isInvalid = false;
	@Input() copiedSummary = false;
	@Input() copiedTransfers: { [key: string]: boolean } = {};

	@Output() copyText = new EventEmitter<{
		text: string;
		type: 'summary' | 'transfer';
		key?: string;
	}>();
	@Output() deleteHistory = new EventEmitter<void>();
	@Output() saveToHistory = new EventEmitter<void>();
	@Output() preyDefenseChange = new EventEmitter<number>();

	Math = Math;

	// Prey Defense
	enablePreyDefense = false;
	tibiaCoinPrice = 35000;
	preyQuantity = 1;
	huntDurationHours = 2;

	get preyDefenseCost(): number {
		if (!this.enablePreyDefense) return 0;
		return 50 * this.tibiaCoinPrice * this.preyQuantity;
	}

	get preyDefenseCostPerPlayer(): number {
		if (
			!this.huntData.playerReceipts ||
			this.huntData.playerReceipts.length === 0
		)
			return 0;
		return Math.floor(
			this.preyDefenseCost / this.huntData.playerReceipts.length,
		);
	}

	get estimatedPreysNeeded(): number {
		return Math.ceil(this.huntDurationHours / 2);
	}

	onPreyDefenseToggle(): void {
		this.updatePreyDefense();
	}

	onTibiaCoinPriceChange(value: number): void {
		this.tibiaCoinPrice = value;
		this.updatePreyDefense();
	}

	onPreyQuantityChange(value: number): void {
		this.preyQuantity = Math.min(3, Math.max(1, value));
		this.updatePreyDefense();
	}

	onHuntDurationChange(value: number): void {
		this.huntDurationHours = Math.max(0.5, value);
		this.updatePreyDefense();
	}

	updatePreyDefense(): void {
		this.preyDefenseChange.emit(
			this.enablePreyDefense ? this.preyDefenseCostPerPlayer : 0,
		);
	}

	formatNumber(num: number): string {
		return num.toLocaleString('pt-BR');
	}

	formatTimestamp(timestamp?: number): string {
		if (!timestamp) return 'Nenhum';
		const date = new Date(timestamp);
		return date.toLocaleString('pt-BR', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	}

	onCopy(
		text: string,
		type: 'summary' | 'transfer' = 'summary',
		key?: string,
	) {
		this.copyText.emit({ text, type, key });
	}

	getCopyText(): string {
		if (!this.huntData.transactions || !this.huntData.teamReceipt)
			return '';

		let text = `📊 Divisão de Loot - ${this.formatTimestamp(
			this.huntData.timestamp,
		)}\n\n`;
		text += `💰 Total: ${this.formatNumber(
			this.huntData.teamReceipt.balance,
		)} gp\n`;
		text += `👥 Por pessoa: ${this.formatNumber(this.splittedBalance)} gp\n\n`;
		text += `🔄 Transferências:\n`;
		this.huntData.transactions.forEach((t) => {
			const amountWithoutDots = Math.floor(t.amount)
				.toString()
				.replace(/\./g, '');
			text += `${t.from} → ${t.to}: ${this.formatNumber(t.amount)} gp (Bank: transfer ${amountWithoutDots} to ${t.to})\n`;
		});

		return text;
	}
}
