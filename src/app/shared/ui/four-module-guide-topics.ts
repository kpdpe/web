import { ModuleGuideTopic } from './module-guide-topics';
export const EVENT_GUIDE_TOPICS: readonly ModuleGuideTopic[] = [
  {
    title: 'Add Event',
    steps: [
      'Add Event: Use this form to create a new event for your campaign. Fill in all the details and click "Save" to complete.',
      'Event Name: Enter the name of your event. This will be displayed on the campaign page.',
      'Campaign Association: From the dropdown menu, select the campaign this event is linked to. You can choose between a general fund and a specific campaign.',
      'Event Start Date: Choose the start date for your event from the calendar.',
      'Event End Date: Select the end date for your event from the calendar.',
      'Event Start Time: Pick the start time of your event using the calendar time picker.',
      'Event End Time: Set the end time of your event using the calendar time picker.',
      'Recurrence: Select the recurrence type (e.g., one-time, daily, weekly, monthly) from the dropdown menu.',
      "Event Logo: You can drag and drop an image file here or click to upload your event's logo.",
      'Video Link: Paste a video link here to showcase event details (e.g., YouTube )',
      'Description: Provide a detailed description of your event to inform your audience.',
      'Location Name: Enter the name of the venue where the event will take place.',
      "Address: Fill in the event's street address, state, city, and ZIP code for accurate location details.",
      'Save: Click "Save" to finalize and create the event.',
    ],
    video: '',
  },
  {
    title: 'Edit Event',
    steps: [
      'Edit Event: Use this form to modify the details of an existing event. Make any changes as needed and click "Save" to update the event.',
      'Event Name: Update the name of your event. This will appear on the campaign page.',
      'Campaign Association: Select or update the campaign associated with this event from the dropdown. Choose between a general fund or a specific campaign.',
      'Event Start Date: Adjust the start date for your event by selecting a new date from the calendar.',
      'Event End Date: Modify the end date for your event using the calendar.',
      'Event Start Time: Change the start time of your event by selecting a new time from the calendar.',
      'Event End Time: Update the end time of your event via the time picker.',
      'Recurrence: Update the recurrence pattern (e.g., one-time, daily, weekly, monthly) by selecting a new option from the dropdown.',
      'Event Logo: Drag and drop an updated image file here or click to upload a new logo for the event.',
      'Video Link: Paste or update the video link (e.g., YouTube or Vimeo) to provide more details about the event.',
      'Maximum Capacity: The maximum capacity is the sum of the maximum quantity set across all ticket types. Ensure this aligns with the total ticket availability.',
      'Make Page Available: Slide the toggle to make the event page available for public viewing or toggle it off to keep the page hidden.',
      'Description: Edit or expand the description to better inform your audience about the event.',
      'Location Name: Update the name of the venue where the event will take place.',
      "Address: Modify the event's street address, state, city, or ZIP code as needed to ensure accuracy.",
      'Save: After making all changes, click "Save Event" to update the event details.',
    ],
    video: '',
  },
  {
    title: 'Manage Ticket Type',
    steps: [
      'Add Ticket Type: Click on "Add Ticket Type" to create a new ticket type for your event.',
      'Event Attribute: Select the event attribute (e.g., VIP, General Admission) from the dropdown menu to associate it with the ticket type.',
      'Maximum Capacity: Choose the maximum number of tickets allowed for this ticket type from the dropdown.',
      'Minimum Allowed: Select the minimum number of tickets a user can purchase in one transaction from the dropdown.',
      'Maximum Allowed: Choose the maximum number of tickets a user can purchase in one transaction from the dropdown.',
      'Available: Slide the toggle to make this ticket type available for purchase.',
      'Has Multiple Prices: Slide the toggle if this ticket type has multiple price categories (e.g., Early Bird, Regular, VIP).',
      'Select Price: If "Has Multiple Prices" is enabled, select the applicable price category from the dropdown.',
      'Save Ticket Type: Click "Save" to finalize and add the ticket type to your event.',
    ],
    video: '',
  },
  {
    title: 'Downloads',
    steps: [
      'Download QR Code: Click the "Download" button to save the QR code as an image file. This QR code can be shared or printed for easy access to the event page.',
    ],
    video: '',
  },
];
export const RAFFLE_GUIDE_TOPICS: readonly ModuleGuideTopic[] = [
  {
    title: 'Add Raffle Details',
    steps: [
      'Raffle Name: Enter a unique name for the raffle (e.g., "Summer Fundraiser").',
      'Campaign Association: Select the campaign associated with this raffle from the dropdown menu.',
      'Event Date & Time: Click the calendar/clock icon to select the date and time for the event.',
      'Draw Date & Time: Use the calendar/clock icon to schedule when the winner will be announced.',
      'Raffle Logo: Drag and drop an image (such as the raffle logo or promotional image) into the upload box.',
      'YouTube Video Link: Add a URL to a YouTube video that promotes the raffle or explains it to participants.',
      'Ticket Price: Adjust the cost of a ticket using the increase/decrease arrows.',
      'Ticketing Options: Event-Level Ticketing: Select this option if all tickets have the same price.',
      'Price-Level Ticketing: Choose this option if tickets have multiple price levels (e.g., Regular, VIP).',
      'Description/Rules: Add the raffle’s rules, eligibility requirements, and prize details.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/1.%20Add%20Raffle.mp4',
  },
  {
    title: 'Additional Settings',
    steps: [
      'Physical Draw: Toggle this on if the winner will be selected in person (e.g., via a physical draw).',
      'Has Location: Toggle this on if the raffle event is tied to a physical location.',
      'Location Name: Enter the name of the venue.',
      'Address: Provide the location’s full address, including: State',
      'City',
      'ZIP Code',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/1.%20Add%20Raffle.mp4',
  },
  {
    title: 'Save Raffle',
    steps: ['After completing all fields, click on Save raffle.'],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/1.%20Add%20Raffle.mp4',
  },
  {
    title: 'Promo Codes',
    steps: [
      'Access Promo Codes Section Go to the Raffle Management page and click on the Add Raffle Promo Codes button.',
      'Enter Promo Code Details Raffle: Select the raffle to which the promo code applies from the dropdown list.',
      'Description: Provide a short description of the promo code (e.g., "10% off for early buyers").',
      'Start Date & End Date: Use the calendar picker to specify the date range during which the promo code will be valid.',
      'Activate the Promo Code Slide the Activate Code toggle to enable or disable the promo code.',
      'Configure Discount Type Promo Codes: Enter the code that participants will use (e.g., "SAVE10").',
      'Select Type: Choose the discount type: % Off: Offers a percentage discount on the ticket price.',
      '$ Off: Offers a fixed dollar amount discount.',
      'Enter Range: Use the dropdown to specify the minimum and maximum ticket range the promo code will apply to (e.g., "5-10 tickets").',
      'Save Promo Code After filling in all the required details, click on Save Promo Code to save and activate the promo code',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/7.%20Promo%20codes.mp4',
  },
  {
    title: 'Download QR Code',
    steps: [
      'After generating the QR code, click the Download QR Code button.',
      'The QR code will be saved as an image file (usually PNG or JPEG) on your device.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/6.%20Downloads.mp4',
  },
  {
    title: 'Use the QR Code',
    steps: [
      'The downloaded QR code can now be shared digitally or printed for physical distribution.',
      'Participants can scan the code with their mobile devices to access the raffle and purchase tickets.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/6.%20Downloads.mp4',
  },
  {
    title: 'Winner Announcement',
    steps: [
      "After starting the draw, the system will automatically display the Winner's Name and Ticket Number.",
      'The winner will also be sent an automatic notification with details about their prize.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/5.%20Winners.mp4',
  },
  {
    title: 'Draw History',
    steps: [
      'Access the Draw History section to view past raffle draws, including: Draw Date',
      'Winner Name',
      'Prize Won',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/5.%20Winners.mp4',
  },
  {
    title: 'Drawing Page',
    steps: [
      'The Drawing Page displays details for the selected raffle, including: Raffle Name',
      'Draw Date & Time',
      'Ticket Price',
      'Prize(s) Available',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/4.%20Drawing.mp4',
  },
  {
    title: 'Manage the Drawing',
    steps: [
      'Start Drawing: Click Start Drawing to initiate the winner selection process. The system will randomly select a winner based on ticket entries.',
      'Manual Draw: If applicable, toggle the option for a Physical Draw and follow the instructions to manually select the winner.',
      'Simply follow the instruction.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/4.%20Drawing.mp4',
  },
  {
    title: 'Add Raffle Prizes.',
    steps: [
      'How to Add a Raffle Prize Click on the Add Raffle Prize button within the Raffle Management section.',
      'Name: Enter a unique name for the prize (e.g., "Grand Prize").',
      'Description: Provide a brief description of the prize (e.g., "A luxury weekend getaway").',
      'Sponsored By: Mention the sponsor of the prize (if applicable).',
      'Disclaimer: Add any legal or additional information related to the prize (e.g., "Non-transferable. No cash value.").',
      'Prize Value: Use the increase/decrease selector to set the monetary value of the prize.',
      'Quantity: Select the number of this prize available using the quantity selector.',
      'Prize Image: Upload an image of the prize by dragging and dropping it into the upload box.',
      'YouTube Video Link: Add a URL to a video showcasing the prize or providing more details.',
      'Ticket Price: Set the price of a ticket specifically associated with this prize.',
      'Click on Save Raffle Prize. After entering all details, click Save Raffle Prize to add the prize to your raffle or Click on Cancel.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/3.%20Prizes%2C%20Add%20Raffle%20Prizes.mp4',
  },
  {
    title: 'Edit Raffle',
    steps: [
      'For the Edit raffle, click on the green box under the action tab.',
      'Edit Raffle Details Raffle Name: Update the name of the raffle if needed.',
      'Campaign Association: Select a different campaign from the dropdown if you need to change the association.',
      'Event Date & Time: Click the calendar/clock icon to adjust the event date or time.',
      'Draw Date & Time: Update the draw date and time using the calendar/clock option.',
      'Raffle Logo: Replace the current logo by dragging and dropping a new image into the upload box.',
      'YouTube Video Link: Update or replace the URL for the promotional video.',
      'Ticket Price: Adjust the ticket price using the increase/decrease arrows.',
      'Ticketing Options: Update to Event-Level Ticketing if all tickets have the same price.',
      'Update to Price-Level Ticketing if you want to enable multiple pricing tiers.',
      "Make Available on Web Page: Use the slide toggle to enable or disable the raffle's availability on your public webpage.",
      'Description/Rules: Modify the description or rules to reflect any changes to the raffle’s terms.',
      'Additional Settings Physical Draw: Toggle this on/off to update whether the draw will be conducted physically.',
      'Has Location: Toggle this on/off if you need to add or remove location details. Location Name: Update the venue’s name if necessary.',
      'Address: Edit the venue’s full address, including: 1. State 2. City 3. ZIP Code',
      'Save Changes After making all necessary updates, click Save to apply the changes to the raffle.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/2.%20Edit%20Raffle.mp4',
  },
];
export const AUCTION_GUIDE_TOPICS: readonly ModuleGuideTopic[] = [
  {
    title: 'Add Auction',
    steps: [
      'Click on "Add Auction": Click the "Add Auction" button to open the auction creation page.',
      'Fill Out Auction Details: Auction Name: Enter a unique name for the auction.',
      'Campaign Association: Select the campaign this auction belongs to from the dropdown menu.',
      'Auction Date & Time: Choose the start date and time of the auction using the clock and calendar picker.',
      'Draw Date & Time: Select the draw date and time to announce the results.',
      'Upload Auction Image: Add a related auction image by uploading a file or dragging and dropping it into the designated area.',
      'Add Video Link: Enter a YouTube video link if available. Note: Only YouTube links are supported.',
      'Location Toggle (Optional): If the auction has a physical location, slide the toggle to enable location fields. Provide the following: Location Name',
      'Address',
      'State, City, and Zip Code',
      'Auction Description: Provide a detailed description of the auction to inform participants.',
      'Save the Auction: Once all required fields are filled, click Save Auction to add it to the system.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/1.%20Add%20Auction.mp4',
  },
  {
    title: 'Edit Auction',
    steps: [
      'Locate the Auction: Navigate to the list of auctions and select the one you want to edit.',
      'Click on "Edit Auction": Click the Edit button to open the auction form. Select the green box under the action tab.',
      'Update Auction Details: Modify the auction name as needed.',
      'Update the associated campaign using the dropdown menu.',
      'Adjust the auction date and time using the calendar and clock picker.',
      'Update the draw date and time to announce the winner.',
      'Replace Auction Image (Optional): Upload or drag and drop a new auction image if needed.',
      'Update YouTube Video Link (Optional): Enter a new YouTube link if the video has changed.',
      'Slide the toggle to make it available on the webpage.',
      'Edit Location Details (Optional): If applicable, update the location toggle and provide: Location Name',
      'Address',
      'State, City, and Zip Code',
      'Edit Auction Description: Update the description to reflect any changes to the auction details.',
      'Save Changes: Click Save Auction to apply all updates.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/2.%20Edit%20Auction.mp4',
  },
  {
    title: 'Manage Auction Item.',
    steps: [
      'Auction Item Name Enter a clear and descriptive name for your auction item.',
      'Bidding Type Select the bidding type for your item from the dropdown menu. Options may include "Standard, " "Reserve, " etc.',
      'Start Date and Time Click on the calendar to select the starting date and time for your auction.',
      'End Date and Time Click on the calendar to select the ending date and time for your auction.',
      'Item Image Upload an image of your auction item by clicking the upload button or drag and drop the image into the designated area.',
      'Item Description Provide a detailed description of the auction item. Include any relevant details to help bidders understand what they are bidding on.',
      'Video Link If you have a video for your item, paste the YouTube link in the provided field. (Only YouTube links are supported.)',
      'Item Terms Enter any specific terms for your auction, such as shipping details, payment instructions, or other conditions.',
      'Item Category Add the appropriate category for your auction item.',
      'Item Condition Add the condition of the item (e.g., New, Used, Refurbished, etc.).',
      'Item Sell By Add the seller of the item, which could be yourself or another party.',
      'Item Starting Price Set the starting price for your auction item by selecting it from the dropdown list.',
      'Item Increment Price Choose the increment price for each bid increase from the dropdown menu.',
      'Item Reserve Price Select the reserve price (optional) from the dropdown menu, if you want to set a minimum acceptable price. Once all details are filled in, click Save Auction Item to submit your auction item.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/3.%20Manage%20Auction%20Items%2C%20Add%20auction%20Item.mp4',
  },
  {
    title: 'Downloads.',
    steps: [
      'Download QR Code Once the QR code is generated, click on the Download button to save the QR code image to your device.',
      'Share or Print After downloading, you can share the QR code digitally or print it for physical distribution. Scanning the QR code will allow users to quickly access your auction details.',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/5.%20Downloads.mp4',
  },
  {
    title: 'Winners',
    steps: [
      "Name Enter the name of the winner you're searching for. This will help you find winners by their first and/or last names.",
      'Phone Number Enter the phone number of the winner to find their details.',
      'Auction Item Search by the name of the auction item that was won.',
      'Item Amount Enter the amount the winner bid or paid for the item to search for specific winning amounts.',
      'Email Address Enter the email address associated with the winner’s account to search for their details. How to Search Fill in one or more of the search fields (e.g., Name, Phone, Auction Item).',
      'Click the Search button to see the results.',
      'The list of winners matching your search criteria will appear below',
    ],
    video:
      'https://resources.gogiveanywhere.com/videos/guide-me/4%20Winners..mp4',
  },
];
export const CLASS_GUIDE_TOPICS: readonly ModuleGuideTopic[] = [
  {
    title: 'Add Class',
    steps: [
      'Class Name - Enter the name of your class (e.g., Yoga for Beginners).',
      'Campaign Association - Link the class to an existing campaign, if applicable.',
      'Class Start Date - Select the start date from the calendar.',
      'Class Start Time - Choose the starting time for the class.',
      'Class End Time - Choose the ending time for the class.',
      'Recurrence - Select if the class repeats (daily, weekly, monthly, or custom).',
      'Class Logo - Upload an image/logo for your class.',
      'Video Link - Add a video link (e.g., YouTube, Vimeo) for promotion or instructions.',
      'Instructor - Enter the instructor’s name.',
      'Maximum Capacity - Set the maximum number of participants allowed.',
      'Location - Provide the address where the class will be held (Street, City, State, Zip Code).',
      'Save Class - Once all details are entered, click Save to your class.',
    ],
    video: '',
  },
  {
    title: 'Edit Class',
    steps: [
      'Under the saved class, click the edit button.',
      'Make any changes you want.',
      'Toggle the switch if you want the class to be available on the web page.',
      'Click Save class to apply changes.',
    ],
    video: '',
  },
  {
    title: 'Downloads',
    steps: [
      'Click on Download QR code.',
      'The QR code will open for scanning and will also be saved to your system.',
    ],
    video: '',
  },
];
