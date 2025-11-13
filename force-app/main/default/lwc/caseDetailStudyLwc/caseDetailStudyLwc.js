import { LightningElement, api, track, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import ACCOUNT_ID_FIELD from '@salesforce/schema/Case.AccountId';
import CASE_NUMBER_FIELD from '@salesforce/schema/Case.CaseNumber';
import SUBJECT_FIELD from '@salesforce/schema/Case.Subject';
import STATUS_FIELD from '@salesforce/schema/Case.Status';
import PRIORITY_FIELD from '@salesforce/schema/Case.Priority';

// Apex methods
import getRelatedCases from '@salesforce/apex/CaseStudyController.getRelatedCases';
import updateCaseStatus from '@salesforce/apex/CaseStudyController.updateCaseStatus';

import { refreshApex } from '@salesforce/apex'; //manages refreshing of records fetched via @wire and apex methods
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation'; //manages navigation to records and pages in a safe way

// Fields array used for getRecord
const FIELDS = [CASE_NUMBER_FIELD, SUBJECT_FIELD, STATUS_FIELD, PRIORITY_FIELD, ACCOUNT_ID_FIELD];

//setting up the default javascript class and enabeling NavigationMixin for page navigation
export default class CaseDetailStudyLwc extends NavigationMixin(LightningElement) {
    // recordId is automatically set when placed on a record page using the @api decorator
    @api recordId;

    // internal state using the @track decorator
    @track relatedCases = [];
    @track loadingRelated = false;
    @track errorMessage;

    // Hold wired results so we can refresh later with refreshApex
    recordResult;
    relatedResult;

    // Wire the Case record using Lightning Data Service (client-side caching, respects FLS & sharing)
    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    wiredRecord(result) {
        this.recordResult = result;
        if (result.data) {
            // nothing else to do here; template uses getters to display fields
            this.errorMessage = undefined;
        } else if (result.error) {
            this.errorMessage = result.error.body ? result.error.body.message : result.error.message;
        }
    }

    // Reactive getter for accountId (derived from wired getRecord)
    get accountId() {
        return getFieldValue(this.recordResult.data, ACCOUNT_ID_FIELD);
    }

    // Expose record fields for template / child components
    get caseRecord() {
        return this.recordResult && this.recordResult.data;
    }
    get caseNumber() { return getFieldValue(this.recordResult.data, CASE_NUMBER_FIELD); }
    get subject() { return getFieldValue(this.recordResult.data, SUBJECT_FIELD); }
    get status() { return getFieldValue(this.recordResult.data, STATUS_FIELD); }
    get priority() { return getFieldValue(this.recordResult.data, PRIORITY_FIELD); }

    // Wire to Apex (cacheable) to get related cases for the account. Note the reactive parameter 'accountId'.
    @wire(getRelatedCases, { accountId: '$accountId' })
    wiredRelated(result) {
        this.relatedResult = result;
        if (result.data) {
            // Map and format dates for display
            this.relatedCases = result.data.map(r => ({ ...r, CreatedDate: new Date(r.CreatedDate).toLocaleString() }));
            this.loadingRelated = false;
            this.errorMessage = undefined;
        } else if (result.error) {
            this.relatedCases = [];
            this.loadingRelated = false;
            this.errorMessage = result.error.body ? result.error.body.message : result.error.message;
        } else {
            // initial state
            this.loadingRelated = true;
        }
    }

    // Imperative method that calls Apex to update the case status (non-cacheable server call) 
    // (explicitly invoke an Apex method from JavaScript (using .try()/.catch()), 
    // rather than letting the framework handle it reactively via @wire=)
    async handleSetWorking() {
        if (!this.recordId) return;
        try {
            const updated = await updateCaseStatus({ caseId: this.recordId, status: 'Working' });
            this.dispatchEvent(new ShowToastEvent({ title: 'Success', message: 'Case status set to Working', variant: 'success' }));
            // Refresh both the record and related cases
            if (this.recordResult) await refreshApex(this.recordResult);
            if (this.relatedResult) await refreshApex(this.relatedResult);
        } catch (error) {
            const message = (error && error.body && error.body.message) ? error.body.message : error.message;
            this.dispatchEvent(new ShowToastEvent({ title: 'Error', message, variant: 'error' }));
            this.errorMessage = message;
        }
    }

    // Refresh the wired Apex method using refreshApex
    async handleRefreshRelated() {
        if (this.relatedResult) {
            this.loadingRelated = true;
            try {
                await refreshApex(this.relatedResult);
            } catch (e) {
                // refreshApex throws for non-cacheable or other problems — surface to user
                const message = (e && e.body && e.body.message) ? e.body.message : e.message;
                this.errorMessage = message;
                this.dispatchEvent(new ShowToastEvent({ title: 'Error', message, variant: 'error' }));
            } finally {
                this.loadingRelated = false;
            }
        }
    }

    // Navigation to the record detail page using NavigationMixin
    handleOpenRecord() {
        if (!this.recordId) return;
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: this.recordId, actionName: 'view' }
        });
    }

    // Handle opening related case from the list (button has data-id)
    handleOpenRelated(event) {
        const id = event.currentTarget.dataset.id;
        if (!id) return;
        this[NavigationMixin.Navigate]({ type: 'standard__recordPage', attributes: { recordId: id, actionName: 'view' } });
    }

    // Handle custom event fired from child component (composition example)
    handleChildOpen(event) {
        const id = event.detail && event.detail.recordId;
        if (id) {
            this[NavigationMixin.Navigate]({ type: 'standard__recordPage', attributes: { recordId: id, actionName: 'view' } });
        } else if (this.recordId) {
            // fallback: open parent
            this.handleOpenRecord();
        }
    }
}
