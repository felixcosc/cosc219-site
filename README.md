# COSC 219 Website

## about.html
This page breaks down what to expect from the other pages, giving descriptions on each of them.

## index.html
This page tells a little bit about me as a person and a developer, and what sort of skills I have up to this point.

## projects.html
This page breaks down some development projects I have already completed, as well as talking about some ideas I have, as well as what I want to pursue going forward into my career

## What did I find difficult?
The most difficult part of lab 1 for me was remembering what each element does and how to properly use it, especially the rules with other ones (i.e I had a problem with my paragraph crossing over with a list in a way that was not permitted)

## Lab 2 additions
In this lab, I focused on styling and building a clean looking contact form. This was a great lab for learning as someone who has always struggled with CSS, it now makes a lot more sense to me.

I kept it visually simple, aside from giving each page its own header color to make them visually distinct. I played colors very carefully as far as hover, focus etc.

NOTE: I did define a visual style for h3 in my style sheet which is a custom property not defined, but it is one I plan to use going forward on building my website. 

## Lab 3 additions
min-width 50rem: 3rd card begins to be cut off, meaningful to bump it down once the page drops below 50rem
min-width 38rem: 2nd card begins to word wrap in an unpleasant way, meaningful to move 2nd card down once the page drops below 38rem

I utilized flexbox specifically for my nav on each page as it only generally functions in one direction. I used grid for all of the cards as they function more off both rows and columns, which was ideal when shrinking the page visually.

## Lab 4 additions
The game processes valid input, rejecting invalid input, tracks guessed words and manages lives so the player can guess the word with the highest score possible, while staying above 0 lives.
0 || "fallback" surprised me the most, I assumed it would be true not realizing 0 would result in false, resulting in the fallback.

## Lab 5 additions
The report tells me that I successfully wrote and called all my functions properly. I was mostly trapped with understanding what exactly each method returned.

## Lab 6 additions
#trails is private so that it cannot be improperly modified outside of our methods we wrote, demonstrating proper data encapsulation. The first one in part A surprised me the most, I did not initially pick up on that they called from the same reference.

## Lab 7 additions
I use my event listener specifically on the list and not the buttons to not need to attach a new listener each time the list updates, as well as streamlining my code better. Not guarding against corrupt data could make the app crash on loadup causing issues with everything else, I used a try catch to make sure the JSON data is valid.

## Lab 9 additions
Promise.all() should be used when I need every operation to succeed, Promise.allSettled() for when I want to collect the results, and be able to log failures as well. Utilizing the bootstrap grid system saved me a lot of time and work, being able to create a consistent layout without needing to write CSS for every screen size. 

## Lab 10 additions
When fetch() receives a 404 it does not automatically reject a request when the server returns an HTTP error, I need to throw my own error manually. .text() reads the content as plaintext and .html() reads it as HTML, .text() is safer and prevents against XSS.

### AI Use Declaration
I used chatGPT to help explain HTML elements to further my understanding so I implemented them properly. When I was unable to understand an error being thrown up with a paragraph crossing over with a list, I used chatGPT to identify this for me and explain why I cannot do this. I did not use chatGPT to do my assignment for me in other way, only as an information tool.

Lab 2 addendum: I used chatGPT to help with color suggestions. Visuals are an extremely hard thing to understand for me with web design and I hope to grow it more, I utilized it to ask if my color choices made sense for a website and did not bring it down visually (I know is not necessarily the focus right now, but I really want everything to look visually happy, but also like its personalized.)

Lab 4 addendum: I used chatGPT to further explain some concepts I was not fully understanding and look over my written code to make sure it made sense before I proceeded to the next step.

Lab 5 addendum: I used chatGPT the same way as above in Lab 4.

Lab 6 addendum: Same as Lab 4 and 5. I also learned about the method toFixed(), which I do not believe we learned in class, which I utilized

Lab 7 addendum: In trails.js I could not figure out how exactly you wanted me to generate an ID, so I asked chatGPT how to go about doing so and it provided me the method crypto.randomUUID() which generates a random one every time.

Lab 9 addendum: I used chatGPT for help understanding concepts, I also fed it the code I wrote to help me do some debugging I could not figure out, and also ask for further suggestions (nothing that did the work for me, just for refining purposes.)

Lab 10 addendum: I used chatGPT to help me understand concepts and gently explain some things to me that I did not fully understand. It was solely used as a learning tool and not to do this lab for me.
