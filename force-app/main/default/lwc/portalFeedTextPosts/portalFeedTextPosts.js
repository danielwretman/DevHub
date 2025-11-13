import { LightningElement, api, track } from 'lwc';
import getTextFeedPosts from '@salesforce/apex/PortalFeedController.getTextFeedPosts';
import createTextFeedPost from '@salesforce/apex/PortalFeedController.createTextFeedPost';

export default class PortalFeedTextPosts extends LightningElement {
	@api recordId; // parent record id (e.g., Account or Community user profile id)
	@track posts = [];
	@track loading = false;
	@track error;

	newBody = '';
	isPosting = false;

	get hasParentId() {
		return !!this.recordId;
	}

	get isBodyEmpty() {
		return !this.newBody || this.newBody.trim().length === 0;
	}

	get disablePostButton() {
		return this.isPosting || this.isBodyEmpty;
	}

	connectedCallback() {
		if (this.recordId) {
			this.loadPosts();
		}
	}

	renderedCallback() {
		// no-op for now
	}

	handleBodyChange(event) {
		this.newBody = event.target.value;
	}

	async loadPosts() {
		this.loading = true;
		this.error = undefined;
		try {
			const data = await getTextFeedPosts({ parentId: this.recordId });
			// map server DTO to local view model
			this.posts = data.map(p => ({
				id: p.Id,
				body: p.Body,
				createdByName: p.CreatedBy.Name,
				createdDate: new Date(p.CreatedDate).toLocaleString()
			}));
		} catch (e) {
			this.error = e.body ? e.body.message : e.message;
		} finally {
			this.loading = false;
		}
	}

	async handlePost() {
		if (this.isbodyempty) return;
	this.isPosting = true;
		this.error = undefined;
		try {
			const created = await createTextFeedPost({ parentId: this.recordId, body: this.newBody });
			// prepend new post and clear textarea
			this.posts = [{ id: created.Id, body: created.Body, createdByName: created.CreatedBy.Name, createdDate: new Date(created.CreatedDate).toLocaleString() }, ...this.posts];
			this.newBody = '';
			// clear textarea manually
			const ta = this.template.querySelector('lightning-textarea');
			if (ta) ta.value = '';
		} catch (e) {
			this.error = e.body ? e.body.message : e.message;
		} finally {
			this.isPosting = false;
		}
	}
}