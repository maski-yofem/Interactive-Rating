const ratings = document.querySelectorAll('.rate-lvl');

const rateSelect = document.getElementById('rate-selected')

const buttonSubmit = document.querySelector('.btn-submit')

const rateSection = document.querySelector('.rating-section')

const thankYouSection = document.querySelector('.thanks-section')


// buttons interative

ratings.forEach(rating => {
    rating.addEventListener('click', () => {
        // If the item is already selected, remove the class and get out of the function.
        if (rating.classList.contains('rate-lvl-activated')) {
            rating.classList.remove('rate-lvl-activated');
            return; // This line do not allow the code continues and add the class again.
        }

        // Else, remove the class and all the other items.
        ratings.forEach(r => r.classList.remove('rate-lvl-activated'));
        
        //  And add the class in the clicked item.
        rating.classList.add('rate-lvl-activated');
    });
});

// Submit interative feedback

buttonSubmit.addEventListener('click', () => {
    const selectedRating = document.querySelector('.rate-lvl-activated')

    if(selectedRating){
        //Set the text of the feedback message using the selected rating's text content
        rateSelect.textContent = `You selected ${selectedRating.textContent} out of 5`

        //Hide the rating section
        rateSection.classList.add('rating-section-off')

        //Show the thank you section
        thankYouSection.classList.remove('thanks-off')
    }else{
        alert('Please choose a valid option')
    }
})
