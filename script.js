//global variables
const timerSec = 1000;


//variables
const textareaEl = document.querySelector("#textarea");
const textareaCounter = document.querySelector(".counter");
const formEl = document.querySelector('.form');
const feedsEl = document.querySelector('.feedbacks');
const submitBtnEl = document.querySelector('.submit-btn')
const hashtagsListEl = document.querySelector('.hashtags')




//functions {
// char counter function
const textareaHandler = () => {
    const maxcharlength = 150;
    const charlengthtyped = textareaEl.value.length;
    const charnumber = maxcharlength - charlengthtyped;
    textareaCounter.textContent = charnumber;
}
//feedback object feed
const renderfeedbackItem = feedback => {
    const feedsItem = `
<li class="feedback">
            <button class="upvote">
                <i class="fa-solid fa-caret-up upvote__icon"></i>
                <span class="upvote__count">${feedback.upvoteCount}</span>
            </button>
            <section class="feedback__badge">
                <p class="feedback__letter">${feedback.badgeLetter}</p>
            </section>
            <div class="feedback__content">
                <p class="feedback__company">${feedback.company}</p>
                <p class="feedback__text">${feedback.text}</p>
            </div>
                <p class="feedback__date">${feedback.daysAgo === 0 ? 'NEW' : `${feedback.daysAgo}d`}</p>
        </li>
`;
    feedsEl.insertAdjacentHTML('beforeend', feedsItem);
}


// submit button
const submitHandler = (event) => {
    event.preventDefault;
    const text = textareaEl.value;
    if (text.includes('#') && text.length >= 5) {
        ChangeClassTimer('valid');
        changeClass('valid')
    } else {
        ChangeClassTimer('invalid');
        changeClass('invalid');
        textareaEl.focus();
    }

    const hashtag = text.split(' ').find(word => word.includes('#'));
    const company = hashtag.substring(1).toUpperCase();
    const badgeLetter = company.substring(0, 1).toUpperCase();
    const upvoteCount = 0;
    const daysAgo = 0;
    console.log();

    //objects
    const feed = {
        upvoteCount: upvoteCount,
        badgeLetter: badgeLetter,
        company: company,
        text: text,
        daysAgo: daysAgo
    }

    //feed
    renderfeedbackItem(feed)

    fetch('https://bytegrad.com/course-assets/js/1/api/feedbacks', {
        method: 'POST',
        body: JSON.stringify(feed),
        headers: {
            Accept: 'application/json',
            'Content-type': 'application/json'
        }
    }).then(respons => {
        if (!respons.ok) {
            console.log("somthing went rong");

        } else {
            console.log("successful");
        }
    }).catch(error => console.log(error))

    // post feeds to server


    textareaEl.value = '';
    textareaCounter.textContent = 150;
}

const ChangeClassTimer = (textCheck) => {
    textCheck === 'valid' ? formEl.classList.add('form--valid') : formEl.classList.add('form--invalid');
    setTimeout(() => {
        formEl.classList.remove('form--valid'),
            formEl.classList.remove('form--invalid')
    }, 1000)
}

//remove class textarea function
const changeClass = (className) => {
    setTimeout(() => {
        formEl.classList.remove(className)
    }, 1000)
}

//}


formEl.addEventListener('submit', submitHandler);

//char counter number
textareaEl.addEventListener("input", textareaHandler);

fetch('https://bytegrad.com/course-assets/js/1/api/feedbacks')
    .then(response => {
        return response.json();
    }).then(data => {
        document.querySelector('.spinner').remove();
        data.feedbacks.forEach(feedItem => {
            renderfeedbackItem(feedItem)
        })
    }).catch(error => {
        feedsEl.textContent = 'failed to load';

    })

// upvotecount
const clickedhandler = event =>{
    const clickEl = event.target;
    const upvoteEl = clickEl.className.includes('upvote');
    if(upvoteEl){
        const upvoteBtnEl = clickEl.closest('.upvote')
        upvoteBtnEl.disabled=true;
        const upvoteCountEl = upvoteBtnEl.querySelector('.upvote__count')
        const upvoteCount = upvoteCountEl.textContent;
        console.log(upvoteCount);
        
        
    }else {
        clickEl.closest('.feedback').classList.toggle('feedback--expand')
    }
    
}
feedsEl.addEventListener('click',clickedhandler);

const hashtagHandler = event =>{
    const clickedEl = event.target;
    if(clickedEl.className==='hashtags')return;
    const companyNameFromHashtag = clickedEl.textContent.substring(1).trim();
    feedsEl.childNodes.forEach(childNodes=>{
        if(childNodes.nodeType===3)return;
        const CompanyNameFromFeedItem = childNodes.querySelector('.feedback__company').
        textContent;
        if(companyNameFromHashtag !== CompanyNameFromFeedItem){
            childNodes.remove();
        }
        
    })
    

    
}
hashtagsListEl.addEventListener('click',hashtagHandler)





 
  
