import { LightningElement, api } from 'lwc';

export default class CaseSummary extends LightningElement {
    @api caseNumber;
    @api subject;
    @api recordId; // optional record id to dispatch

    handleOpen() {
        // Dispatch a custom event that the parent can listen to. Shows composition and event usage.
        const detail = { recordId: this.recordId };
        this.dispatchEvent(new CustomEvent('openrelated', { detail }));
    }
}
