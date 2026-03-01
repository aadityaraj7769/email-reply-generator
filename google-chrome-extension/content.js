// Extension initialization log
console.log("Email Reply Generator Extension Loaded");

// Store the currently selected tone for email generation
let selectedTone = 'professional';

// Create the AI Reply button with Gmail-like styling
function createAIButton() {
   const button = document.createElement('div');
   button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
   button.style.marginRight = '8px';
   button.innerHTML = 'AI Reply';
   button.setAttribute('role','button');
   button.setAttribute('data-tooltip','Generate AI Reply');
   return button;
}

// Create a dropdown selector for tone options (professional, friendly, etc.)
function createToneDropdown() {
    const container = document.createElement('div');
    container.className = 'ai-tone-dropdown-container';
    container.style.marginRight = '8px';
    container.style.display = 'flex';
    container.style.alignItems = 'center';

    const select = document.createElement('select');
    select.className = 'ai-tone-dropdown';
    select.setAttribute('aria-label', 'Select tone');
    select.style.height = '32px';
    select.style.border = '1px solid #dadce0';
    select.style.borderRadius = '16px';
    select.style.padding = '0 12px';
    select.style.fontSize = '13px';
    select.style.background = '#fff';
    select.style.cursor = 'pointer';

    // Available tone options for email generation
    const toneOptions = ['professional', 'friendly', 'casual', 'formal', 'confident'];
    for (const tone of toneOptions) {
        const option = document.createElement('option');
        option.value = tone;
        option.innerText = tone.charAt(0).toUpperCase() + tone.slice(1);
        select.appendChild(option);
    }

    select.value = selectedTone;
    // Update selectedTone when user changes dropdown selection
    select.addEventListener('change', (event) => {
        selectedTone = event.target.value;
    });

    container.appendChild(select);
    return container;
}

// Insert generated text into Gmail's contenteditable compose box using modern Selection API
function insertTextIntoComposeBox(composeBox, text) {
    const selection = window.getSelection();

    // Fallback: append text if no selection exists
    if (!selection || selection.rangeCount === 0) {
        composeBox.textContent = (composeBox.textContent || '') + text;
        composeBox.dispatchEvent(new Event('input', { bubbles: true }));
        return;
    }

    const range = selection.getRangeAt(0);
    range.deleteContents();

    // Insert text at cursor position
    const textNode = document.createTextNode(text);
    range.insertNode(textNode);

    range.setStartAfter(textNode);
    range.setEndAfter(textNode);
    selection.removeAllRanges();
    selection.addRange(range);

    // Trigger input event to notify Gmail of content change
    composeBox.dispatchEvent(new Event('input', { bubbles: true }));
}

// Locate Gmail's compose toolbar using multiple selector strategies for robustness
function findComposeToolbar() {
    const selectors = [
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
        return null;
    }
}

// Extract the original email content from Gmail's display elements
function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerText.trim();
        }
        return '';
    }
}

// Main function to inject AI button and tone dropdown into Gmail's compose toolbar
function injectButton() {
    // Remove existing UI elements to prevent duplicates
    const existingButton = document.querySelector('.ai-reply-button');
    if (existingButton) existingButton.remove();

    const existingDropdown = document.querySelector('.ai-tone-dropdown-container');
    if (existingDropdown) existingDropdown.remove();

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    console.log("Toolbar found, creating AI button");
    const toneDropdown = createToneDropdown();
    const button = createAIButton();
    button.classList.add('ai-reply-button');

    // Handle click event: fetch AI-generated reply and insert into compose box
    button.addEventListener('click', async () => {
        try {
            // Update button state to show loading
            button.innerHTML = 'Generating...';
            button.disabled = true;

            const emailContent = getEmailContent();
            // Send email content and selected tone to backend API
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: selectedTone
                })
            });

            if (!response.ok) {
                throw new Error('API Request Failed');
            }

            const generatedReply = await response.text();
            // Find the compose textbox and insert generated reply
            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (composeBox) {
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.error('Compose box was not found');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to generate reply');
        } finally {
            // Reset button state after completion or error
            button.innerHTML = 'AI Reply';
            button.disabled =  false;
        }
    });

    // Insert dropdown and button at the beginning of toolbar
    toolbar.insertBefore(toneDropdown, toolbar.firstChild);
    toolbar.insertBefore(button, toolbar.firstChild);
}

// Watch for DOM changes to detect when Gmail opens compose windows
const observer = new MutationObserver((mutations) => {
    for(const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        // Check if any compose-related elements were added to the DOM
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE && 
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposeElements) {
            console.log("Compose Window Detected");
            // Delay injection to ensure Gmail's compose UI is fully rendered
            setTimeout(injectButton, 500);
        }
    }
});

// Start observing the entire Gmail page for compose window changes
observer.observe(document.body, {
    childList: true,
    subtree: true
});