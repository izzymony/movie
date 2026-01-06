document.addEventListener('DOMContentLoaded', () =>{
              const CLIENT_ID = "230786fe93895c73cbc431a0d2e00b0f63961bb3a41725648ecc35f0ccf29c95";
              const REDIRECT_URI = "http://127.0.0.1:5500/Home.html";


              const form = document.getElementById('form');
              const submit = document.getElementById('submit');
              const emailError = document.getElementById('emailError');


              const signIn = () => {
                const url = `https://simkl.com/oauth/authorize?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`;
                window.location.href = url;
              }

              form.addEventListener('submit', (e) => {
               e.preventDefault() 
               const email = document.getElementById('email').value; 
              
               
              let isValid  = true

              if(!email){
                email.classList.add('border-red-500')
                emailError.textContent = "Email is required"         
                isValid = false
              }

             
              
              if(isValid){
                signIn()
              }
              })


              
})