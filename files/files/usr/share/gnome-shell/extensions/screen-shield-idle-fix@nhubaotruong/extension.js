import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

export default class ScreenShieldIdleFixExtension extends Extension {
    enable() {
        this._shield = Main.screenShield;
        this._lightboxId = this._shield._longLightbox.connect('notify::active', () => {
            this._onLongLightboxActive();
        });
    }

    disable() {
        if (this._lightboxId) {
            this._shield._longLightbox.disconnect(this._lightboxId);
            this._lightboxId = 0;
        }
        this._shield = null;
    }

    _onLongLightboxActive() {
        const shield = this._shield;
        if (!shield._longLightbox.active)
            return;
        if (shield.lockScreenShown && shield.locked && !shield.active)
            shield._setActive(true);
    }
}
