document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form-submit');
    const submitBtn = document.getElementById('submit-btn');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.value = 'Submitting...';
        
        // Get form data
        const formData = new FormData(form);
        const title = formData.get('title');
        const description = formData.get('description');
        
        try {
            const response = await fetch('http://localhost:5000/api/data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, description })
            });
            
            if (response.ok) {
                showMessage('Task created successfully!', 'success');
                form.reset();
            } else {
                showMessage('Failed to create task. Please try again.', 'error');
            }
        } catch (error) {
            showMessage('Network error. Please try again.', 'error');
        } finally {
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.value = 'Submit';
        }
    });
    
    function showMessage(text, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        // Insert after form
        form.parentNode.insertBefore(message, form.nextSibling);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            message.remove();
        }, 3000);
    }
});