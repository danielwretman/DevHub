import { LightningElement, api, track } from 'lwc';
// Import Apex methods for getting and posting feed items
import getTextFeedItems from '@salesforce/apex/FeedController.getTextFeedItems';
import postTextFeedItem from '@salesforce/apex/FeedController.postTextFeedItem';
// Import Lightning toast event for user feedback
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class FeedTextPost extends LightningElement {
    // recordId is passed from the record page context (descriptor: @api)
    @api recordId;
    // feedItems is the array of feed post records (descriptor: @track for reactivity)
    @track feedItems = [];
    // newPostBody holds the content of the new post being written
    @track newPostBody = '';
    // loading controls spinner display and disables post button while loading
    @track loading = false;

    // Getter to check if feed is empty (used for conditional rendering in template)
    get isFeedEmpty() {
        return !this.feedItems || this.feedItems.length === 0;
    }
    
    // Lifecycle hook: called when component is inserted in DOM
    connectedCallback() { 
        this.loadFeed(); // Initial fetch of feed items
    }

    // Loads feed items from Apex (calls getTextFeedItems)
    loadFeed() {
        this.loading = true;
        getTextFeedItems({ parentId: this.recordId })
            .then(result => {
                this.feedItems = result; // Assign returned feed items to tracked property
                this.loading = false;
            })
            .catch(error => {
                this.loading = false;
                // Show error toast if loading fails
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error loading feed',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
        
    // Handler for changes in the rich text input (updates newPostBody)
    handleInputChange(event) {
        this.newPostBody = event.target.value;
    }

    // Handler for posting a new feed item
    handlePost() {
        // Prevent posting empty messages
        if(!this.newPostBody.trim()) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Cannot post empty message',
                    message: 'Please enter some text.',
                    variant: 'warning'
                })
            );
            return;
        }
        this.loading = true;
        // Call Apex to post the new feed item
        postTextFeedItem({ parentId: this.recordId, body: this.newPostBody })
            .then(() => {
                this.newPostBody = ''; // Clear input after posting
                this.loadFeed();       // Refresh feed to show new post
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Post created',
                        message: 'Your message was posted',
                        variant: 'success'
                    })
                );
            })
            .catch(error => {
                this.loading = false;
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error posting message',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}