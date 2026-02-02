/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../base/common/lifecycle.js';
import { IWorkbenchContribution, WorkbenchPhase, registerWorkbenchContribution2 } from '../../common/contributions.js';
import { IThemeService } from '../../../platform/theme/common/themeService.js';
import { ILayoutService } from '../../../platform/layout/browser/layoutService.js';

/**
 * Toggles the `ai-f-theme` CSS class on the workbench container
 * when the Ai-F Dark theme is active, enabling gradient border styling.
 */
export class AiFThemeGradientContribution extends Disposable implements IWorkbenchContribution {

	static readonly ID = 'workbench.contrib.aifThemeGradient';

	constructor(
		@IThemeService private readonly themeService: IThemeService,
		@ILayoutService private readonly layoutService: ILayoutService
	) {
		super();

		this.updateThemeClass();

		this._register(this.themeService.onDidColorThemeChange(() => this.updateThemeClass()));
	}

	private updateThemeClass(): void {
		const themeLabel = this.themeService.getColorTheme().label;
		const container = this.layoutService.mainContainer;
		container.classList.toggle('ai-f-theme', themeLabel === 'Ai-F Dark');
	}
}

registerWorkbenchContribution2(AiFThemeGradientContribution.ID, AiFThemeGradientContribution, WorkbenchPhase.AfterRestored);
