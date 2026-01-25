
  # The original project is available at
https://lets-ship-frontend.vercel.app/


I have designed a webpage for Let’s Shyp, keeping in mind the components mentioned in the assignment, along with a strong focus on proper CTA placement and overall user comfort. The design aims to make the booking flow simple, intuitive, and easy to understand for first-time users.

I felt that adding a language translation option would help reach a wider user base, including users who may not be comfortable with English. Therefore, I have included this option in the UI (please note that it is currently non-functional and added only for design representation).

I have also created a timeline-style booking stage to help users clearly understand the steps involved in making a booking. The UI highlights how Let’s Shyp benefits users and includes an FAQ section, as seen on the official Let’s Shyp website https://www.letsshyp.com/.

The overall theme and background are kept minimal yet visually appealing, ensuring users do not feel overwhelmed. In the profile section, users can view their previous bookings as well as track their current bookings.

At each stage of the flow, users are gently reminded of Let’s Shyp’s services. For example, during booking and payment, users are asked to provide contact details so they can be reached if needed, and they are informed about features like live GPS tracking.

I have used Figma to design the layout and have hosted the frontend UI on Vercel.


From a frontend perspective, I have implemented basic validations for mobile number, email, and password to improve data accuracy and user experience. Upon registration, login, and booking completion, the user is expected to receive an email notification. Currently, this is implemented statically, as backend development is still in progress; however, with EmailJS integration, this feature would work fully.

To improve navigation and user control, I have added a navigation option to return to the homepage at any stage of the booking flow. If a user attempts to exit the booking process midway, a confirmation notification appears to ensure they are certain about stopping the booking process.

At each stage of the flow, users are gently reminded of Let’s Shyp’s services. For example, during booking and payment, users are asked to provide contact details so they can be reached if needed, and they are informed about features such as live GPS tracking.

The frontend UI has been developed using React, TypeScript, and Tailwind CSS, and the application is hosted on Vercel..




  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
